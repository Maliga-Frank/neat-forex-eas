import crypto from 'crypto';
import axios from 'axios';
import nodemailer from 'nodemailer';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, GetCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const REGION = process.env.AWS_REGION || 'eu-north-1';
const TABLE_NAME = process.env.DDB_TABLE_NAME || 'neatforexeas-licenses';
const REFERRAL_TABLE_NAME = process.env.DDB_REFERRAL_TABLE_NAME || 'neatforexeas-referrals';

// Spacemail SMTP config (populated via Lambda environment variables)
const SPACEMAIL_HOST = process.env.SPACEMAIL_HOST || 'mail.spacemail.com';
const SPACEMAIL_PORT = Number(process.env.SPACEMAIL_PORT || 465);
const SPACEMAIL_SECURE = process.env.SPACEMAIL_SECURE
  ? String(process.env.SPACEMAIL_SECURE).toLowerCase() === 'true'
  : SPACEMAIL_PORT === 465;
const SPACEMAIL_USER = process.env.SPACEMAIL_USER || 'no-reply@tradoquent.com';
const SPACEMAIL_PASS = process.env.SPACEMAIL_PASS || '';

const FROM_EMAIL = process.env.FROM_EMAIL || process.env.SPACEMAIL_USER || 'no-reply@tradoquent.com';
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || 'support@tradoquent.com';
const BRAND_NAME = 'Tradoquent';

const EX5_BUCKET = process.env.EX5_BUCKET || '';
const DOWNLOAD_BASE_URL = process.env.DOWNLOAD_BASE_URL || '';
const EMAIL_VERIFY_SECRET = process.env.EMAIL_VERIFY_SECRET || process.env.PAYPAL_CLIENT_SECRET || 'tradoquent-dev-verify-secret';

// Exness Partnership API config (populated via Lambda environment variables)
const EXNESS_API_KEY = process.env.EXNESS_API_KEY || '';
const EXNESS_API_SECRET = process.env.EXNESS_API_SECRET || '';
const EXNESS_API_BASE_URL = process.env.EXNESS_API_BASE_URL || 'https://my.exnessaffiliates.com';
const EXNESS_FALLBACK_API_BASE_URL = process.env.EXNESS_FALLBACK_API_BASE_URL || '';
const EXNESS_AUTH_PATH = process.env.EXNESS_AUTH_PATH || '/api/auth/';
const EXNESS_CLIENTS_PATH = process.env.EXNESS_CLIENTS_PATH || '/api/partner/affiliation/';
const EXNESS_PARTNER_CODE = process.env.EXNESS_PARTNER_CODE || '10kxpmq2kh';

const NOWPAYMENTS_API_URL = 'https://api.nowpayments.io/v1';
const MAX_DEVICES = 5;
const MONTHLY_DAYS = 30;
const CODE_TTL_MS = 10 * 60 * 1000;
const VERIFIED_TOKEN_TTL_MS = 30 * 60 * 1000;

const AUTOMATIC_REFERRAL_BROKERS = new Set(['exness']);
const MANUAL_REFERRAL_BROKERS = new Set(['tickmill', 'hfm']);
const VALID_BROKER_IDS = new Set([...AUTOMATIC_REFERRAL_BROKERS, ...MANUAL_REFERRAL_BROKERS]);

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({ region: REGION }));
const s3 = new S3Client({ region: REGION });

const mailTransport = nodemailer.createTransport({
  host: SPACEMAIL_HOST,
  port: SPACEMAIL_PORT,
  secure: SPACEMAIL_SECURE,
  auth: SPACEMAIL_USER && SPACEMAIL_PASS
    ? {
        user: SPACEMAIL_USER,
        pass: SPACEMAIL_PASS
      }
    : undefined
});

const PRODUCTS = {
  'gold-buzz-pro': {
    id: 'gold-buzz-pro',
    live: true,
    name: 'Glisten Bars',
    priceOnce: '199.00',
    priceMonthly: '29.00',
    filename: 'glisten_bars.ex5',
    demoFilename: 'glisten_bars_demo.ex5'
  }
};

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  };
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function getExpectedTierPrice(product, tierName) {
  const normalized = String(tierName || '').toLowerCase();
  if (normalized.includes('month')) {
    return Number(product.priceMonthly);
  }
  return Number(product.priceOnce);
}

function normalizePayCurrency(rawCurrency) {
  const clean = String(rawCurrency || 'usdtbsc').trim().toLowerCase();
  if (clean === 'usdtbep20' || clean === 'usdt_bep20') {
    return 'usdtbsc';
  }
  return clean || 'usdtbsc';
}

function signPayload(payloadObj) {
  const encoded = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto.createHmac('sha256', EMAIL_VERIFY_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySignedPayload(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', EMAIL_VERIFY_SECRET).update(encoded).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function createSixDigitCode() {
  return String(crypto.randomInt(100000, 1000000));
}

function createLicenseKey(orderRef) {
  const clean = String(orderRef || Date.now()).replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  return `TQ-${clean.slice(-8).padStart(8, 'X')}`;
}

function createReferralLicenseKey(brokerId, accountNumber) {
  const digest = crypto
    .createHash('sha256')
    .update(`${String(brokerId).toLowerCase()}#${String(accountNumber).trim()}`)
    .digest('hex')
    .slice(0, 8)
    .toUpperCase();
  return `TQ-REF-${digest}`;
}

function createDownloadToken(orderRef, productId) {
  return Buffer.from(`${orderRef}:${productId}:${Date.now()}`).toString('base64url');
}

function computeExpiresAt(tierName) {
  const normalized = String(tierName || '').toLowerCase();
  if (normalized.includes('month')) {
    const exp = new Date();
    exp.setUTCDate(exp.getUTCDate() + MONTHLY_DAYS);
    return exp.toISOString();
  }
  return null;
}

function isLicenseExpired(expiresAt) {
  if (!expiresAt) return false;
  const expMs = Date.parse(expiresAt);
  if (Number.isNaN(expMs)) return false;
  return Date.now() > expMs;
}

async function buildDownloadUrl(baseUrl, downloadToken, product, isDemo = false) {
  if (EX5_BUCKET) {
    const key = isDemo ? product.demoFilename : product.filename;
    const command = new GetObjectCommand({
      Bucket: EX5_BUCKET,
      Key: key,
      ResponseContentDisposition: `attachment; filename="${key}"`
    });
    return await getSignedUrl(s3, command, { expiresIn: 60 * 60 * 24 * 7 });
  }
  return `${baseUrl}/api/download/${downloadToken}`;
}

async function sendSpacemail({ toEmail, subject, textBody }) {
  if (!toEmail || !FROM_EMAIL) return;
  if (!SPACEMAIL_USER || !SPACEMAIL_PASS) {
    throw new Error('SPACEMAIL_USER or SPACEMAIL_PASS is not configured in Lambda environment variables.');
  }

  await mailTransport.sendMail({
    from: `"${BRAND_NAME}" <${FROM_EMAIL}>`,
    to: toEmail,
    replyTo: SUPPORT_EMAIL || FROM_EMAIL,
    subject,
    text: textBody
  });
}

async function sendVerificationCodeEmail({ toEmail, code, purpose }) {
  const contextLabel = purpose === 'referral' ? 'Referral EA claim' : 'checkout';
  const textBody = [
    `Your ${BRAND_NAME} verification code for ${contextLabel} is: ${code}`,
    ``,
    `This code expires in 10 minutes. Enter it on the page to confirm your email address.`,
    ``,
    `If you did not request this code, you can safely ignore this email.`,
    `Support: ${SUPPORT_EMAIL}`
  ].join('\n');

  await sendSpacemail({
    toEmail,
    subject: `${code} is your ${BRAND_NAME} verification code`,
    textBody
  });
}

async function sendManualPendingEmail({ toEmail, brokerId, accountNumber, productName }) {
  const textBody = [
    `Your manual referral EA request for ${productName} is now PENDING APPROVAL.`,
    ``,
    `Submitted Details:`,
    `- Broker: ${brokerId}`,
    `- Trading Account Number: ${accountNumber}`,
    `- Email: ${toEmail}`,
    `- Selected EA: ${productName}`,
    `- Current Status: PENDING_APPROVAL`,
    ``,
    `What happens next:`,
    `- Please wait up to 24 hours while we review your referral account.`,
    `- If approved, your EA license key and .ex5 download link will be sent to this email automatically.`,
    `- Your status for this account number and email together is saved, so if you leave the website and come back later, your status will not be lost.`,
    ``,
    `Support: ${SUPPORT_EMAIL}`
  ].join('\n');

  await sendSpacemail({
    toEmail,
    subject: `Referral Request Pending Approval (Up to 24h) · Account #${accountNumber}`,
    textBody
  });
}

async function sendPurchaseEmail({ toEmail, product, tierName, price, licenseKey, expiresAt, downloadUrl }) {
  const validityLine = expiresAt
    ? `- Valid Until: ${expiresAt}`
    : `- Validity: Lifetime (No expiration)`;

  const textBody = [
    `Thank you for your purchase of ${product.name} (${tierName}) from ${BRAND_NAME}!`,
    ``,
    `Purchase Summary:`,
    `- Product: ${product.name}`,
    `- Plan: ${tierName}`,
    `- Amount Paid: $${price} USD`,
    `- 5-Device License Key: ${licenseKey}`,
    validityLine,
    ``,
    `Download your .ex5 file here:`,
    `${downloadUrl}`,
    ``,
    `If you need help installing on MetaTrader 5, contact ${SUPPORT_EMAIL}.`
  ].join('\n');

  await sendSpacemail({
    toEmail,
    subject: `Your ${product.name} License Key & .ex5 Download Link`,
    textBody
  });
}

async function sendReferralEaEmail({ toEmail, brokerId, accountNumber, licenseKey, product, downloadUrl }) {
  const textBody = [
    `Your referral account has been verified and approved for ${product.name} on ${BRAND_NAME}!`,
    ``,
    `Referral Account Details:`,
    `- Broker: ${brokerId}`,
    `- Locked Trading Account Number: ${accountNumber} (1 Account Lock · Any Device · Lifetime + Updates)`,
    `- Referral License Key: ${licenseKey}`,
    `- Assigned EA: ${product.name}`,
    ``,
    `Download your .ex5 file here:`,
    `${downloadUrl}`,
    ``,
    `If you need help installing on MetaTrader 5, contact ${SUPPORT_EMAIL}.`
  ].join('\n');

  await sendSpacemail({
    toEmail,
    subject: `Your Free Referral EA: ${product.name} (Account #${accountNumber})`,
    textBody
  });
}

function isAffiliatedResponse(rawData, email, accountNumber) {
  if (!rawData || typeof rawData !== 'object') return false;
  const targetEmail = String(email || '').trim().toLowerCase();
  const targetAcc = String(accountNumber || '').trim();

  if (
    rawData.affiliated === true ||
    rawData.is_affiliated === true ||
    rawData.affiliation === true ||
    rawData.is_client === true ||
    rawData.has_affiliation === true ||
    rawData.data?.affiliated === true ||
    rawData.data?.is_affiliated === true ||
    rawData.data?.affiliation === true
  ) {
    return true;
  }

  const candidateEmail = String(
    rawData.email || rawData.client_email || rawData.data?.email || ''
  ).trim().toLowerCase();

  if (targetEmail && candidateEmail === targetEmail && rawData.affiliated !== false && rawData.is_affiliated !== false) {
    return true;
  }

  if (targetAcc && JSON.stringify(rawData).includes(targetAcc) && rawData.affiliated !== false) {
    return true;
  }

  return false;
}

function formatHttpError(err) {
  if (!err) return 'Unknown error';
  const status = err.response?.status;
  const statusText = err.response?.statusText;
  const apiMsg =
    err.response?.data?.message ||
    err.response?.data?.error ||
    err.response?.data?.detail ||
    (typeof err.response?.data === 'string' ? err.response.data : '');
  const parts = [];
  if (status) parts.push(`HTTP ${status}${statusText ? ` ${statusText}` : ''}`);
  if (apiMsg) parts.push(String(apiMsg).replace(/\s+/g, ' ').trim().slice(0, 180));
  if (!parts.length) parts.push(err.message || 'Request failed');
  return parts.join(' - ');
}

async function callExnessWithFallback(requestFn) {
  const bases = [EXNESS_API_BASE_URL, EXNESS_FALLBACK_API_BASE_URL].filter(
    (url, idx, arr) => url && arr.indexOf(url) === idx
  );
  const attempts = [];
  for (const baseUrl of bases) {
    const cleanBase = baseUrl.replace(/\/+$/, '');
    try {
      return await requestFn(cleanBase);
    } catch (err) {
      attempts.push(`${cleanBase}: ${formatHttpError(err)}`);
    }
  }
  const combinedErr = new Error(attempts.join(' | '));
  combinedErr.attempts = attempts;
  throw combinedErr;
}

async function fetchExnessToken(primaryAuthPath) {
  const authPaths = [primaryAuthPath, '/api/auth/', '/api/v2/auth/'].filter(
    (p, idx, arr) => p && arr.indexOf(p) === idx
  );
  const authPayloads = [
    { login: EXNESS_API_KEY, password: EXNESS_API_SECRET },
    { email: EXNESS_API_KEY, password: EXNESS_API_SECRET },
    { api_key: EXNESS_API_KEY, api_secret: EXNESS_API_SECRET }
  ];
  let lastAuthErr;
  for (const authPath of authPaths) {
    for (const payload of authPayloads) {
      try {
        const authRes = await callExnessWithFallback((baseUrl) =>
          axios({
            url: `${baseUrl}${authPath}`,
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            data: payload,
            timeout: 8000
          })
        );
        const token =
          authRes.data?.token ||
          authRes.data?.access_token ||
          authRes.data?.jwt ||
          authRes.data?.data?.token ||
          authRes.data?.data?.access_token ||
          '';
        if (token) return token;
      } catch (err) {
        lastAuthErr = err;
      }
    }
  }
  throw lastAuthErr || new Error('Exness authentication failed');
}

async function verifyExnessReferral({ accountNumber, email }) {
  if (!EXNESS_API_KEY || !EXNESS_API_SECRET) {
    return {
      verified: false,
      mode: 'exness_missing_credentials',
      reason: 'EXNESS_API_KEY or EXNESS_API_SECRET is missing in Lambda environment variables.'
    };
  }

  const primaryAuthPath = EXNESS_AUTH_PATH.startsWith('/') ? EXNESS_AUTH_PATH : `/${EXNESS_AUTH_PATH}`;
  const affiliationPath = EXNESS_CLIENTS_PATH.startsWith('/')
    ? EXNESS_CLIENTS_PATH
    : `/${EXNESS_CLIENTS_PATH}`;

  let token = '';
  try {
    token = await fetchExnessToken(primaryAuthPath);
  } catch (authErr) {
    console.error('Exness Auth Error:', authErr.message);
    return {
      verified: false,
      mode: 'exness_auth_failed',
      reason: `Exness authentication failed on ${primaryAuthPath}: ${authErr.message}`
    };
  }

  const headers = {
    Authorization: `JWT ${token}`,
    Accept: 'application/json',
    'Content-Type': 'application/json'
  };

  let affiliationRes;
  try {
    affiliationRes = await callExnessWithFallback((baseUrl) =>
      axios({
        url: `${baseUrl}${affiliationPath}`,
        method: 'POST',
        headers,
        data: { email, account_number: accountNumber, partner_code: EXNESS_PARTNER_CODE },
        timeout: 8000
      })
    );
  } catch (postErr) {
    if (postErr.message.includes('405')) {
      try {
        affiliationRes = await callExnessWithFallback((baseUrl) =>
          axios({
            url: `${baseUrl}${affiliationPath}`,
            method: 'GET',
            headers,
            params: { email, account_number: accountNumber, partner_code: EXNESS_PARTNER_CODE },
            timeout: 8000
          })
        );
      } catch (getErr) {
        console.error('Exness Affiliation Error:', getErr.message);
        return {
          verified: false,
          mode: 'exness_affiliation_error',
          reason: `Exness affiliation check failed on ${affiliationPath}: ${getErr.message}`
        };
      }
    } else {
      console.error('Exness Affiliation Error:', postErr.message);
      return {
        verified: false,
        mode: 'exness_affiliation_error',
        reason: `Exness affiliation check failed on ${affiliationPath}: ${postErr.message}`
      };
    }
  }

  const affiliated = isAffiliatedResponse(affiliationRes.data, email, accountNumber);
  return {
    verified: affiliated,
    mode: affiliated ? 'exness_api_verified' : 'exness_api_not_affiliated',
    reason: affiliated
      ? `Client ${email} is affiliated with Exness partner code ${EXNESS_PARTNER_CODE} (submitted account #${accountNumber}).`
      : `Client ${email} is not affiliated with Exness partner code ${EXNESS_PARTNER_CODE} via ${affiliationPath}.`
  };
}

async function saveLicenseRecord({ licenseKey, productId, tierName, price, buyerEmail, orderId, downloadToken, expiresAt }) {
  await ddb.send(new PutCommand({
    TableName: TABLE_NAME,
    Item: {
      licenseKey,
      productId,
      tierName: tierName || 'License',
      price: String(price || ''),
      buyerEmail: buyerEmail || '',
      orderId: String(orderId),
      downloadToken,
      devices: [],
      expiresAt,
      createdAt: new Date().toISOString()
    },
    ConditionExpression: 'attribute_not_exists(licenseKey)'
  })).catch((err) => {
    if (err.name !== 'ConditionalCheckFailedException') throw err;
  });
}

async function saveReferralSingleAccountLicense({ licenseKey, productId, brokerId, accountNumber, buyerEmail }) {
  await ddb.send(new PutCommand({
    TableName: TABLE_NAME,
    Item: {
      licenseKey,
      productId,
      tierName: 'Referral Single-Account License',
      price: '0.00',
      buyerEmail: buyerEmail || '',
      orderId: `REF-${brokerId}-${accountNumber}`,
      licenseType: 'REFERRAL_SINGLE_ACCOUNT',
      brokerId,
      lockedAccountNumber: String(accountNumber).trim(),
      unlimitedDevices: true,
      devices: [],
      expiresAt: null,
      createdAt: new Date().toISOString()
    },
    ConditionExpression: 'attribute_not_exists(licenseKey)'
  })).catch((err) => {
    if (err.name !== 'ConditionalCheckFailedException') throw err;
  });
}

async function fulfillApprovedReferralRecord({ record, baseUrl, sendEmailNow = true }) {
  const brokerId = String(record.brokerId || '').trim().toLowerCase();
  const accountNumber = String(record.accountNumber || '').trim();
  const email = String(record.email || '').trim().toLowerCase();
  const productId = String(record.claimedProductId || 'gold-buzz-pro').trim();
  const product = PRODUCTS[productId];

  if (!product || !product.live) {
    return { ok: false, message: 'Assigned EA is currently unavailable.' };
  }

  const licenseKey = record.referralLicenseKey || createReferralLicenseKey(brokerId, accountNumber);
  await saveReferralSingleAccountLicense({
    licenseKey,
    productId: product.id,
    brokerId,
    accountNumber,
    buyerEmail: email
  });

  const nowIso = new Date().toISOString();
  await ddb.send(new UpdateCommand({
    TableName: REFERRAL_TABLE_NAME,
    Key: { referralKey: record.referralKey },
    UpdateExpression: 'SET #st = :st, verifiedUnderReferral = :v, referralLicenseKey = :lk, updatedAt = :u',
    ExpressionAttributeNames: { '#st': 'status' },
    ExpressionAttributeValues: {
      ':st': 'APPROVED',
      ':v': true,
      ':lk': licenseKey,
      ':u': nowIso
    }
  }));

  const downloadToken = createDownloadToken(`REF-${accountNumber}`, product.id);
  const downloadUrl = await buildDownloadUrl(baseUrl, downloadToken, product, false);

  if (sendEmailNow && email && !record.approvalEmailSentAt) {
    await sendReferralEaEmail({
      toEmail: email,
      brokerId,
      accountNumber,
      licenseKey,
      product,
      downloadUrl
    });
    await ddb.send(new UpdateCommand({
      TableName: REFERRAL_TABLE_NAME,
      Key: { referralKey: record.referralKey },
      UpdateExpression: 'SET approvalEmailSentAt = :sentAt',
      ExpressionAttributeValues: { ':sentAt': nowIso }
    }));
  }

  return {
    ok: true,
    licenseKey,
    product,
    downloadUrl
  };
}

async function getPayPalAccessToken() {
  const auth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString('base64');
  const response = await axios({
    url: `${process.env.PAYPAL_API}/v1/oauth2/token`,
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    data: 'grant_type=client_credentials'
  });
  return response.data.access_token;
}

export const handler = async (event) => {
  // Support DynamoDB Stream triggers when a manual referral item is marked APPROVED in DynamoDB
  if (Array.isArray(event?.Records) && event.Records[0]?.eventSource === 'aws:dynamodb') {
    for (const rec of event.Records) {
      if (rec.eventName !== 'MODIFY') continue;
      const newImg = rec.dynamodb?.NewImage;
      const oldImg = rec.dynamodb?.OldImage;
      if (!newImg?.referralKey?.S) continue;

      const newStatus = String(newImg.status?.S || '').toUpperCase();
      const oldStatus = String(oldImg?.status?.S || '').toUpperCase();
      const wasApproved = newStatus === 'APPROVED' || newImg.verifiedUnderReferral?.BOOL === true;
      const alreadyApproved = oldStatus === 'APPROVED' || oldImg?.verifiedUnderReferral?.BOOL === true;

      if (wasApproved && !alreadyApproved) {
        const snap = await ddb.send(new GetCommand({
          TableName: REFERRAL_TABLE_NAME,
          Key: { referralKey: newImg.referralKey.S }
        }));
        if (snap.Item) {
          await fulfillApprovedReferralRecord({
            record: snap.Item,
            baseUrl: DOWNLOAD_BASE_URL,
            sendEmailNow: true
          });
        }
      }
    }
    return { ok: true };
  }

  const method = event.requestContext?.http?.method || event.httpMethod || 'GET';
  const rawPath = event.rawPath || event.path || '/';
  const pathClean = rawPath.replace(/^\/[^/]+(?=\/api\/)/, '');

  if (method === 'OPTIONS') {
    return jsonResponse(200, { ok: true });
  }

  let body = {};
  if (event.body) {
    try {
      const rawBody = event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString('utf8') : event.body;
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse(400, { success: false, message: 'Invalid JSON request body.' });
    }
  }

  const query = event.queryStringParameters || {};
  const baseUrl = DOWNLOAD_BASE_URL || `https://${event.requestContext?.domainName || ''}`;

  try {
    // A0. Send 6-digit email verification code
    if (method === 'POST' && pathClean === '/api/email/send-code') {
      const email = String(body.email || '').trim().toLowerCase();
      const purpose = body.purpose === 'referral' ? 'referral' : 'checkout';
      const contextId = String(body.contextId || '').trim();

      if (!isValidEmail(email)) {
        return jsonResponse(400, { success: false, message: 'Please enter a valid email address first.' });
      }

      const code = createSixDigitCode();
      const expiresAt = Date.now() + CODE_TTL_MS;
      const codeHash = crypto.createHash('sha256').update(`${email}:${purpose}:${contextId}:${code}`).digest('hex');
      const challengeToken = signPayload({ email, purpose, contextId, codeHash, expiresAt });

      try {
        await sendVerificationCodeEmail({ toEmail: email, code, purpose });
      } catch (mailErr) {
        console.error('Spacemail Send Error:', mailErr);
        return jsonResponse(400, {
          success: false,
          message: mailErr?.message || 'Unable to send verification email right now.'
        });
      }

      return jsonResponse(200, {
        success: true,
        challengeToken,
        message: `Verification code sent to ${email}. Enter it within 10 minutes.`
      });
    }

    // A1. Confirm 6-digit email verification code
    if (method === 'POST' && pathClean === '/api/email/verify-code') {
      const email = String(body.email || '').trim().toLowerCase();
      const code = String(body.code || '').trim();
      const challengeToken = String(body.challengeToken || '').trim();

      if (!isValidEmail(email) || !/^\d{6}$/.test(code) || !challengeToken) {
        return jsonResponse(400, { success: false, message: 'Enter your email and the 6-digit code.' });
      }

      const payload = verifySignedPayload(challengeToken);
      if (!payload || payload.email !== email || Date.now() > Number(payload.expiresAt || 0)) {
        return jsonResponse(400, { success: false, message: 'Verification code expired or invalid. Click Verify to resend.' });
      }

      const expectedHash = crypto
        .createHash('sha256')
        .update(`${email}:${payload.purpose}:${payload.contextId || ''}:${code}`)
        .digest('hex');

      const a = Buffer.from(expectedHash);
      const b = Buffer.from(String(payload.codeHash || ''));
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return jsonResponse(400, { success: false, message: 'Incorrect verification code. Please check your email and try again.' });
      }

      const verifiedEmailToken = signPayload({
        email,
        purpose: payload.purpose,
        contextId: payload.contextId || '',
        verified: true,
        exp: Date.now() + VERIFIED_TOKEN_TTL_MS
      });

      return jsonResponse(200, {
        success: true,
        verifiedEmailToken,
        message: 'Email verified.'
      });
    }

    // 0. Referral EA Claim (Automatic: Exness | Manual: Tickmill & HFM)
    if (method === 'POST' && pathClean === '/api/referral/claim-ea') {
      const brokerId = String(body.brokerId || '').trim().toLowerCase();
      const email = String(body.email || '').trim().toLowerCase();
      const accountNumber = String(body.accountNumber || '').trim();
      const requestedProductId = String(body.productId || '').trim();
      const verifiedEmailToken = String(body.verifiedEmailToken || '').trim();

      if (!VALID_BROKER_IDS.has(brokerId)) {
        return jsonResponse(400, { success: false, message: `Invalid broker selected: "${brokerId}".` });
      }

      if (!isValidEmail(email)) {
        return jsonResponse(400, { success: false, message: 'Please provide a valid email address.' });
      }

      const emailProof = verifySignedPayload(verifiedEmailToken);
      if (!emailProof || !emailProof.verified || emailProof.email !== email || Date.now() > Number(emailProof.exp || 0)) {
        return jsonResponse(401, { success: false, message: 'Please verify your email address with the 6-digit code first.' });
      }

      if (!accountNumber || !/^[a-zA-Z0-9_-]{3,32}$/.test(accountNumber)) {
        return jsonResponse(400, { success: false, message: `Invalid account number format: "${accountNumber}".` });
      }

      const isManualBroker = MANUAL_REFERRAL_BROKERS.has(brokerId);
      const referralKey = `${brokerId}#${accountNumber}`;
      const existingRecordRes = await ddb.send(new GetCommand({
        TableName: REFERRAL_TABLE_NAME,
        Key: { referralKey }
      }));
      const existingRecord = existingRecordRes.Item;

      // Enforce account + email pair consistency when a record already exists
      if (existingRecord && existingRecord.email && String(existingRecord.email).trim().toLowerCase() !== email) {
        return jsonResponse(409, {
          success: false,
          message: `Account #${accountNumber} on ${brokerId} is already registered with a different email address. Return with the original email and account number to view your status.`
        });
      }

      if (existingRecord) {
        if (requestedProductId && existingRecord.claimedProductId && requestedProductId !== existingRecord.claimedProductId) {
          const lockedEa = PRODUCTS[existingRecord.claimedProductId]?.name || existingRecord.claimedProductId;
          return jsonResponse(409, {
            success: false,
            message: `Account #${accountNumber} is already tied to ${lockedEa} (1 EA per account number). Select ${lockedEa} with your verified email to check or retrieve it.`
          });
        }

        const currentStatus = String(existingRecord.status || (existingRecord.verifiedUnderReferral ? 'APPROVED' : 'PENDING_APPROVAL')).toUpperCase();

        if (currentStatus === 'DENIED') {
          return jsonResponse(403, {
            success: false,
            status: 'DENIED',
            message: existingRecord.denialReason
              ? `Referral claim for Account #${accountNumber} (${email}) was denied: ${existingRecord.denialReason}`
              : `Referral claim for Account #${accountNumber} (${email}) was not approved under our referral program.`
          });
        }

        if (currentStatus === 'PENDING_APPROVAL') {
          return jsonResponse(200, {
            success: true,
            status: 'PENDING_APPROVAL',
            message: `Your request for Account #${accountNumber} and ${email} is still PENDING APPROVAL (please wait up to 24 hours). Once approved, your EA will be sent to your email automatically.`
          });
        }

        const approvedResult = await fulfillApprovedReferralRecord({
          record: { ...existingRecord, claimedProductId: existingRecord.claimedProductId || requestedProductId },
          baseUrl,
          sendEmailNow: true
        });

        if (!approvedResult.ok) {
          return jsonResponse(404, { success: false, message: approvedResult.message });
        }

        return jsonResponse(200, {
          success: true,
          status: 'APPROVED',
          licenseKey: approvedResult.licenseKey,
          lockedAccountNumber: accountNumber,
          downloadUrl: approvedResult.downloadUrl,
          message: `Account #${accountNumber} is approved and tied to ${approvedResult.product.name} (License Key: ${approvedResult.licenseKey}). Your latest .ex5 download link has been sent to ${email}.`
        });
      }

      const product = PRODUCTS[requestedProductId];
      if (!product || !product.live) {
        return jsonResponse(400, { success: false, message: `Selected EA ("${requestedProductId}") is not live or does not exist.` });
      }

      const nowIso = new Date().toISOString();

      // Manual verification brokers (Tickmill & HFM): save PENDING_APPROVAL + send first email
      if (isManualBroker) {
        await ddb.send(new PutCommand({
          TableName: REFERRAL_TABLE_NAME,
          Item: {
            referralKey,
            brokerId,
            verificationMode: 'manual',
            accountNumber,
            email,
            claimedProductId: product.id,
            status: 'PENDING_APPROVAL',
            verifiedUnderReferral: false,
            licenseType: 'REFERRAL_LIFETIME_SINGLE_ACCOUNT',
            createdAt: nowIso,
            updatedAt: nowIso
          },
          ConditionExpression: 'attribute_not_exists(referralKey)'
        }));

        await sendManualPendingEmail({
          toEmail: email,
          brokerId,
          accountNumber,
          productName: product.name
        });

        return jsonResponse(200, {
          success: true,
          status: 'PENDING_APPROVAL',
          message: `Request submitted for Account #${accountNumber} and ${email}. Status is now Pending Approval — please wait up to 24 hours. If approved, your EA will be sent to your email automatically, and your status for this account number and email together will not be lost if you leave and come back later.`
        });
      }

      // Automatic verification broker (Exness)
      const checkResult = await verifyExnessReferral({ accountNumber, email });
      if (!checkResult.verified) {
        return jsonResponse(403, {
          success: false,
          verificationMode: checkResult.mode,
          message: `Verification failed for ${brokerId} Account #${accountNumber} [${checkResult.mode}]: ${checkResult.reason}`
        });
      }

      const licenseKey = createReferralLicenseKey(brokerId, accountNumber);
      await saveReferralSingleAccountLicense({
        licenseKey,
        productId: product.id,
        brokerId,
        accountNumber,
        buyerEmail: email
      });

      await ddb.send(new PutCommand({
        TableName: REFERRAL_TABLE_NAME,
        Item: {
          referralKey,
          brokerId,
          verificationMode: 'automatic',
          accountNumber,
          email,
          claimedProductId: product.id,
          referralLicenseKey: licenseKey,
          status: 'APPROVED',
          verifiedUnderReferral: true,
          verificationModeDetail: checkResult.mode,
          licenseType: 'REFERRAL_LIFETIME_SINGLE_ACCOUNT',
          createdAt: nowIso,
          updatedAt: nowIso
        },
        ConditionExpression: 'attribute_not_exists(referralKey)'
      }));

      const downloadToken = createDownloadToken(`REF-${accountNumber}`, product.id);
      const downloadUrl = await buildDownloadUrl(baseUrl, downloadToken, product, false);

      await sendReferralEaEmail({
        toEmail: email,
        brokerId,
        accountNumber,
        licenseKey,
        product,
        downloadUrl
      });

      return jsonResponse(200, {
        success: true,
        status: 'APPROVED',
        licenseKey,
        lockedAccountNumber: accountNumber,
        downloadUrl,
        message: `Verified (${checkResult.mode})! ${product.name} is now locked to Account #${accountNumber} for a lifetime (any device, with updates). Key ${licenseKey} and download link sent to ${email}.`
      });
    }

    // 1. Verify PayPal order
    if (method === 'POST' && pathClean === '/api/verify-order') {
      const { orderID, productId, tierName, buyerEmail, verifiedEmailToken } = body;
      const normalizedEmail = String(buyerEmail || '').trim().toLowerCase();
      const product = PRODUCTS[productId];

      if (!product || !product.live) {
        return jsonResponse(404, { success: false, message: 'Product not available.' });
      }

      if (!isValidEmail(normalizedEmail)) {
        return jsonResponse(400, { success: false, message: 'Please provide a valid email address.' });
      }

      const emailProof = verifySignedPayload(String(verifiedEmailToken || '').trim());
      if (!emailProof || !emailProof.verified || emailProof.email !== normalizedEmail || Date.now() > Number(emailProof.exp || 0)) {
        return jsonResponse(401, { success: false, message: 'Please verify your email address with the 6-digit code first.' });
      }

      const accessToken = await getPayPalAccessToken();
      const orderRes = await axios({
        url: `${process.env.PAYPAL_API}/v2/checkout/orders/${orderID}`,
        method: 'GET',
        headers: { Authorization: `Bearer ${accessToken}` }
      });

      let status = orderRes.data.status;
      if (status === 'APPROVED') {
        const capRes = await axios({
          url: `${process.env.PAYPAL_API}/v2/checkout/orders/${orderID}/capture`,
          method: 'POST',
          headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' }
        });
        status = capRes.data.status;
      }

      if (status !== 'COMPLETED') {
        return jsonResponse(400, { success: false, message: `PayPal order status is ${status}, not COMPLETED.` });
      }

      const paidAmount = orderRes.data.purchase_units?.[0]?.amount?.value || product.priceOnce;
      const resolvedTier = tierName || 'License';
      const expectedPrice = getExpectedTierPrice(product, resolvedTier);

      if (Math.abs(Number(paidAmount) - expectedPrice) > 0.01) {
        return jsonResponse(400, { success: false, message: `Paid amount ($${paidAmount}) does not match tier price ($${expectedPrice}).` });
      }

      const expiresAt = computeExpiresAt(resolvedTier);
      const licenseKey = createLicenseKey(orderID);
      const downloadToken = createDownloadToken(orderID, productId);
      const downloadUrl = await buildDownloadUrl(baseUrl, downloadToken, product, false);

      await saveLicenseRecord({
        licenseKey,
        productId,
        tierName: resolvedTier,
        price: paidAmount,
        buyerEmail: normalizedEmail,
        orderId: orderID,
        downloadToken,
        expiresAt
      });

      await sendPurchaseEmail({
        toEmail: normalizedEmail,
        product,
        tierName: resolvedTier,
        price: paidAmount,
        licenseKey,
        expiresAt,
        downloadUrl
      });

      return jsonResponse(200, {
        success: true,
        licenseKey,
        expiresAt,
        downloadToken,
        message: 'Payment verified, license saved, and email sent.'
      });
    }

    // 2. NOWPayments create payment
    if (method === 'POST' && pathClean === '/api/nowpayments/create-payment') {
      const { productId, tierName, payCurrency } = body;
      const product = PRODUCTS[productId];

      if (!product || !product.live) {
        return jsonResponse(404, { success: false, message: 'Product not available.' });
      }

      if (!process.env.NOWPAYMENTS_API_KEY || process.env.NOWPAYMENTS_API_KEY === 'your_nowpayments_api_key_here') {
        return jsonResponse(400, { success: false, message: 'NOWPAYMENTS_API_KEY is not configured in Lambda environment variables.' });
      }

      const resolvedTier = tierName || 'License';
      const serverPrice = Number(body.price) > 0 ? Number(body.price) : getExpectedTierPrice(product, resolvedTier);
      const normalizedCurrency = normalizePayCurrency(payCurrency);

      try {
        const npRes = await axios({
          url: `${NOWPAYMENTS_API_URL}/payment`,
          method: 'POST',
          headers: {
            'x-api-key': process.env.NOWPAYMENTS_API_KEY,
            'Content-Type': 'application/json'
          },
          data: {
            price_amount: serverPrice,
            price_currency: 'usd',
            pay_currency: normalizedCurrency,
            order_id: `${productId}-${Date.now()}`,
            order_description: `${product.name} (${resolvedTier})`
          },
          timeout: 12000
        });

        const p = npRes.data || {};
        if (!p.pay_address || !p.pay_amount) {
          return jsonResponse(400, {
            success: false,
            message: p.message || `NOWPayments returned an incomplete invoice for ${normalizedCurrency.toUpperCase()}.`
          });
        }

        return jsonResponse(200, {
          success: true,
          paymentId: p.payment_id,
          payAddress: p.pay_address,
          payAmount: p.pay_amount,
          payCurrency: p.pay_currency || normalizedCurrency,
          paymentStatus: p.payment_status || 'waiting',
          invoiceUrl: p.invoice_url || ''
        });
      } catch (npErr) {
        console.error('NOWPayments create-payment error:', formatHttpError(npErr));
        return jsonResponse(400, {
          success: false,
          message: `NOWPayments error (${normalizedCurrency.toUpperCase()}): ${formatHttpError(npErr)}`
        });
      }
    }

    // 3. NOWPayments status
    const statusMatch = pathClean.match(/^\/api\/nowpayments\/status\/([^/]+)$/);
    if (method === 'GET' && statusMatch) {
      const paymentId = decodeURIComponent(statusMatch[1]);
      const product = PRODUCTS[query.productId] || PRODUCTS['gold-buzz-pro'];
      const buyerEmail = query.buyerEmail || '';
      const price = query.price || product.priceOnce;
      const tierName = query.tierName || 'License';

      if (!process.env.NOWPAYMENTS_API_KEY) {
        return jsonResponse(400, { success: false, message: 'NOWPAYMENTS_API_KEY is not configured.' });
      }

      try {
        const npRes = await axios({
          url: `${NOWPAYMENTS_API_URL}/payment/${encodeURIComponent(paymentId)}`,
          method: 'GET',
          headers: { 'x-api-key': process.env.NOWPAYMENTS_API_KEY },
          timeout: 12000
        });

        const paymentStatus = npRes.data?.payment_status || 'waiting';
        const paid = ['finished', 'confirmed', 'sending'].includes(paymentStatus);

        if (paid) {
          const expiresAt = computeExpiresAt(tierName);
          const licenseKey = createLicenseKey(paymentId);
          const downloadToken = createDownloadToken(paymentId, product.id);
          const downloadUrl = await buildDownloadUrl(baseUrl, downloadToken, product, false);

          await saveLicenseRecord({
            licenseKey,
            productId: product.id,
            tierName,
            price,
            buyerEmail,
            orderId: paymentId,
            downloadToken,
            expiresAt
          });

          await sendPurchaseEmail({
            toEmail: buyerEmail,
            product,
            tierName,
            price,
            licenseKey,
            expiresAt,
            downloadUrl
          });

          return jsonResponse(200, {
            success: true,
            paid: true,
            paymentStatus,
            licenseKey,
            expiresAt,
            downloadToken
          });
        }

        return jsonResponse(200, { success: true, paid: false, paymentStatus });
      } catch (statusErr) {
        console.error('NOWPayments status error:', formatHttpError(statusErr));
        return jsonResponse(400, {
          success: false,
          message: `Status check failed: ${formatHttpError(statusErr)}`
        });
      }
    }

    // 4. Demo download redirect
    const demoMatch = pathClean.match(/^\/api\/download-demo\/([^/]+)$/);
    if (method === 'GET' && demoMatch) {
      const product = PRODUCTS[demoMatch[1]];
      if (!product || !product.live || !EX5_BUCKET) {
        return { statusCode: 404, body: 'Demo file unavailable.' };
      }
      const demoUrl = await buildDownloadUrl(baseUrl, '', product, true);
      return { statusCode: 302, headers: { Location: demoUrl }, body: '' };
    }

    // 5. Paid download redirect
    const dlMatch = pathClean.match(/^\/api\/download\/([^/]+)$/);
    if (method === 'GET' && dlMatch) {
      const decoded = Buffer.from(dlMatch[1], 'base64url').toString('utf8');
      const [, productId] = decoded.split(':');
      const product = PRODUCTS[productId];
      if (!product || !product.live || !EX5_BUCKET) {
        return { statusCode: 404, body: 'Download unavailable.' };
      }
      const signedUrl = await buildDownloadUrl(baseUrl, dlMatch[1], product, false);
      return { statusCode: 302, headers: { Location: signedUrl }, body: '' };
    }

    // 6. MT5 License Check via DynamoDB
    if (method === 'GET' && pathClean === '/api/verify-device') {
      const { key, device, account } = query;
      if (!key || !device) {
        return { statusCode: 400, body: 'INVALID_REQUEST' };
      }

      const res = await ddb.send(new GetCommand({
        TableName: TABLE_NAME,
        Key: { licenseKey: key }
      }));

      if (!res.Item) {
        return { statusCode: 200, body: 'INVALID_KEY' };
      }

      if (isLicenseExpired(res.Item.expiresAt)) {
        return { statusCode: 200, body: 'EXPIRED' };
      }

      if (res.Item.lockedAccountNumber) {
        const currentAccount = String(account || '').trim();
        if (!currentAccount) {
          return { statusCode: 200, body: 'ACCOUNT_REQUIRED' };
        }
        if (currentAccount !== String(res.Item.lockedAccountNumber).trim()) {
          return { statusCode: 200, body: 'UNAUTHORIZED_ACCOUNT' };
        }
        return { statusCode: 200, body: 'AUTHORIZED' };
      }

      const devices = Array.isArray(res.Item.devices) ? res.Item.devices : [];
      if (devices.includes(device)) {
        return { statusCode: 200, body: 'AUTHORIZED' };
      }

      if (devices.length < MAX_DEVICES) {
        await ddb.send(new UpdateCommand({
          TableName: TABLE_NAME,
          Key: { licenseKey: key },
          UpdateExpression: 'SET devices = list_append(if_not_exists(devices, :empty), :dev)',
          ExpressionAttributeValues: {
            ':empty': [],
            ':dev': [device]
          }
        }));
        return { statusCode: 200, body: 'AUTHORIZED' };
      }

      return { statusCode: 200, body: 'BLOCKED_DEVICE_LIMIT_REACHED' };
    }

    return jsonResponse(404, { success: false, message: 'Route not found.' });
  } catch (err) {
    console.error('Lambda Error:', err);
    return jsonResponse(500, {
      success: false,
      message: err?.message || 'Internal server error.'
    });
  }
};

const API_BASE_URL = 'https://itbgtofruhenrtt6z2g2up34vq0ibksi.lambda-url.eu-north-1.on.aws';
const CRYPTO_POLL_INTERVAL_MS = 6000;
const DEFAULT_VERIFY_COOLDOWN_SEC = 45;
const TP_INVITE_STORAGE_PREFIX = 'tq_tp_invited_v1_';

const PAGE_ROUTES = {
  home: '/index.html',
  products: '/products.html',
  'ea-detail': '/ea.html',
'signal-terminal': '/signal-terminal.html',
  referrals: '/referrals.html',
  'copy-trading': '/copy-trading.html',
  'knowledge-hub': '/knowledge-hub.html',
  contact: '/contact.html',
  about: '/about.html',
  terms: '/terms.html',
  privacy: '/privacy.html',
  refund: '/refund.html'
};

function apiUrl(routePath) {
  return `${API_BASE_URL}${routePath}`;
}

async function parseJsonSafe(res) {
  const rawText = await res.text();
  try {
    return JSON.parse(rawText);
  } catch {
    return { success: false, message: rawText || `Server returned HTTP ${res.status}` };
  }
}

function deriveCustomerNameFromEmail(email) {
  const localPart = String(email || '').split('@')[0] || 'Tradoquent Client';
  const cleaned = localPart.replace(/[._-]+/g, ' ').trim();
  if (!cleaned) return 'Tradoquent Client';
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function triggerTrustpilotWebsiteInvitation({ recipientEmail, referenceId, productName, tags }) {
  const cleanEmail = String(recipientEmail || '').trim().toLowerCase();
  const cleanRef = String(referenceId || '').trim();
  if (!cleanEmail || !cleanRef || typeof window.tp !== 'function') return;

  const dedupeKey = `${TP_INVITE_STORAGE_PREFIX}${cleanEmail}_${cleanRef}`;
  try {
    if (localStorage.getItem(dedupeKey)) {
      return;
    }
    localStorage.setItem(dedupeKey, new Date().toISOString());
  } catch {
    // Proceed if storage is restricted
  }

  const invitationPayload = {
    recipientEmail: cleanEmail,
    recipientName: deriveCustomerNameFromEmail(cleanEmail),
    referenceId: cleanRef,
    source: 'InvitationScript'
  };

  if (Array.isArray(tags) && tags.length > 0) {
    invitationPayload.tags = tags;
  }
  if (productName) {
    invitationPayload.products = [
      {
        sku: cleanRef,
        name: productName,
        productUrl: window.location.href
      }
    ];
  }

  window.tp('createInvitation', invitationPayload);
}

const EAPRODUCTS = [
  {
    id: 'glisten-bars',
    live: true,
    name: 'Glisten Bars',
    badge: 'Live · Best Seller',
    pair: 'XAUUSD',
    strategyType: 'Breakout',
    returnTimeframe: 'Daily',
    numericPrice: 1200,
    priceMonthly: '80.00',
    price3Months: '200.00',
    price6Months: '360.00',
    price1Year: '680.00',
    priceOnce: '1200.00',
    shortDesc: 'A breakout EA designed for Gold that places pending orders beyond confirmed swing points with strict drawdown control.',
    desc: 'Glisten Bars reads the XAUUSD chart for confirmed swing highs and lows that are still intact in multiple timeframes, then places buy-stop and sell-stop orders just beyond them, so a trade opens only if price actually breaks the level. Every order carries its own stop loss and take profit, and unfilled orders expire on their own. ',
    img: '/images/glisten-bars.jpg',
    myfxbookAccountId: '12356141',
    myfxbookUrl: 'https://www.myfxbook.com/portfolio/glisten-bars-cents/12356141',
    gain: '--',
    daily: '--',
    monthly: '--',
    dd: '--',
    characteristics: [
      { text: 'Optimized strictly for XAUUSD (Gold).', type: 'dos' },
      { text: 'Built in timeframes therefore works the same when placed on any timeframe.', type: 'dos' },
      { text: 'Built-in automated news filter pauses trading before high-impact FOMC releases.', type: 'dos' },
      { text: 'Works for any broker, best for ECN broker with raw spreads.', type: 'dos' },
      { text: 'Recommended Minimum balance is 600$.', type: 'dos' },
      { text: 'Backtest based on real ticks before using real account.', type: 'dos' },
      { text: 'Do not use inputs that are not favourable with your balance.', type: 'dont' },
      { text: 'Do not manually override automated stop-loss thresholds during trades.', type: 'dont' }
    ]
  },
  {
    id: 'trend-master',
    live: false,
    name: 'Tradoquent Trend Master EA',
    badge: 'Coming Soon',
    pair: 'EURUSD',
    strategyType: 'Trend',
    returnTimeframe: 'Weekly',
    numericPrice: 149,
    priceMonthly: '19.00',
    price3Months: '49.00',
    price6Months: '89.00',
    price1Year: '129.00',
    priceOnce: '149.00',
    shortDesc: 'Multi-timeframe trend follower for major currency pairs with profit locks.',
    desc: 'Multi-currency trend follower designed for EURUSD and GBPUSD H4 timeframes with advanced multi-timeframe trend confirmation and dynamic lot-scaling.',
    img: '/images/trend-master.jpg',
    myfxbookAccountId: '',
    myfxbookUrl: 'https://www.myfxbook.com/',
    gain: '+215.4%',
    daily: '+0.28%',
    monthly: '+8.45%',
    dd: '9.5%',
    characteristics: [
      { text: 'Trades major pairs (EURUSD, GBPUSD) on H4 trend breakouts.', type: 'dos' },
      { text: 'Utilizes trailing profit locks to protect open equity during retracements.', type: 'dos' },
      { text: 'Recommended minimum account balance of $500 for standard micro lots.', type: 'dos' },
      { text: 'Do not interrupt basket closures during major session openings.', type: 'dont' },
      { text: 'Avoid running on exotic currency crosses with high swap fees.', type: 'dont' }
    ]
  },
  {
    id: 'nexus-grid',
    live: false,
    name: 'Tradoquent Nexus Grid EA',
    badge: 'Coming Soon',
    pair: 'Multi',
    strategyType: 'Averaging',
    returnTimeframe: 'Monthly',
    numericPrice: 249,
    priceMonthly: '39.00',
    price3Months: '99.00',
    price6Months: '169.00',
    price1Year: '219.00',
    priceOnce: '249.00',
    shortDesc: 'Structured averaging engine with basket take-profit and equity guards.',
    desc: 'Sophisticated grid averaging system with dynamic basket take-profit, intelligent drawdown mitigation controls, and institutional risk management algorithms.',
    img: '/images/nexus-grid.jpg',
    myfxbookAccountId: '',
    myfxbookUrl: 'https://www.myfxbook.com/',
    gain: '+410.2%',
    daily: '+0.41%',
    monthly: '+12.10%',
    dd: '11.0%',
    characteristics: [
      { text: 'Advanced grid recovery algorithm with hard equity stop protection.', type: 'dos' },
      { text: 'Operates efficiently across correlated currency pairs simultaneously.', type: 'dos' },
      { text: 'Requires VPS with ping under 15ms to broker trading server.', type: 'dos' },
      { text: 'Do not exceed recommended risk multipliers in input settings.', type: 'dont' },
      { text: 'Do not use accounts with leverage lower than 1:100.', type: 'dont' }
    ]
  },
  {
    id: 'news-flash-sniper',
    live: false,
    name: 'Tradoquent News Flash Sniper',
    badge: 'Coming Soon',
    pair: 'XAUUSD',
    strategyType: 'Hedging',
    returnTimeframe: 'Daily',
    numericPrice: 299,
    priceMonthly: '49.00',
    price3Months: '129.00',
    price6Months: '199.00',
    price1Year: '259.00',
    priceOnce: '299.00',
    shortDesc: 'Volatility hedge and breakout execution around scheduled macro releases.',
    desc: 'Automated pending order straddle strategy engineered to capture explosive volatility during NFP, CPI, and FOMC macroeconomic releases.',
    img: '/images/news-flash-sniper.jpg',
    myfxbookAccountId: '',
    myfxbookUrl: 'https://www.myfxbook.com/',
    gain: '+520.5%',
    daily: '+0.52%',
    monthly: '+15.40%',
    dd: '12.4%',
    characteristics: [
      { text: 'Places automated bracket orders moments before major macroeconomic data drops.', type: 'dos' },
      { text: 'Includes instant breakeven trailing stops to lock in windfall gains.', type: 'dos' },
      { text: 'Works best on institutional low-latency ECN execution feeds.', type: 'dos' },
      { text: 'Do not disable automated slippage protection parameters.', type: 'dont' },
      { text: 'Avoid testing on demo servers with artificial execution latency.', type: 'dont' }
    ]
  },
  {
    id: 'volatility-breakout',
    live: false,
    name: 'Tradoquent Volatility Breakout',
    badge: 'Coming Soon',
    pair: 'EURUSD',
    strategyType: 'Breakout',
    returnTimeframe: 'Weekly',
    numericPrice: 179,
    priceMonthly: '24.00',
    price3Months: '64.00',
    price6Months: '114.00',
    price1Year: '149.00',
    priceOnce: '179.00',
    shortDesc: 'Session breakout logic with spread filtering and automated stop management.',
    desc: 'Captures breakout momentum at the London and New York session opens with automated trailing stops, spread filters, and robust risk protection.',
    img: '/images/volatility-breakout.jpg',
    myfxbookAccountId: '',
    myfxbookUrl: 'https://www.myfxbook.com/',
    gain: '+289.1%',
    daily: '+0.33%',
    monthly: '+9.80%',
    dd: '7.9%',
    characteristics: [
      { text: 'Targets opening range breakouts during London and NY crossover hours.', type: 'dos' },
      { text: 'Strict spread filter avoids executing trades during quiet Asian liquidity hours.', type: 'dos' },
      { text: 'Compatible with standard and cent accounts on MetaTrader 5.', type: 'dos' },
      { text: 'Do not run outside specified trading hours without adjusting session filters.', type: 'dont' },
      { text: 'Do not trade during bank holidays when liquidity is thin.', type: 'dont' }
    ]
  }
];

const BROKER_PARTNERS = [
  {
    id: 'exness',
    name: 'Exness',
    verificationMode: 'automatic',
    logo: '/images/broker-exness.jpg',
    referralUrl: 'https://one.toexness.com/boarding/sign-up/a/10kxpmq2kh',
    referralCode: '10kxpmq2kh',
    supportsCopyTrade: false,
    copyNote: ''
  },
  {
    id: 'hfm',
    name: 'HFM',
    verificationMode: 'manual',
    logo: '/images/broker-hfm.jpg',
    referralUrl: 'https://register.hfm.com/sv/en/new-live-account/?refid=30612472',
    referralCode: '',
    supportsCopyTrade: true,
    copyNote: 'Flexible account types with built-in copy trading support.'
  },
  {
    id: 'tickmill',
    name: 'Tickmill',
    verificationMode: 'manual',
    logo: '/images/broker-tickmill.jpg',
    referralUrl: 'https://my.tickmill.com?utm_campaign=ib_link&utm_content=IB41276012&utm_medium=Open+Account&utm_source=link&lp=https%3a%2f%2fmy.tickmill.com%2fen%2fsign-up',
    referralCode: 'IB41276012',
    supportsCopyTrade: true,
    copyNote: 'Competitive commission structure and tight spreads on major pairs.'
  }
];

function getSortedBrokersAlphabetically() {
  return [...BROKER_PARTNERS].sort((a, b) => a.name.localeCompare(b.name));
}

function getEaUrl(eaId) {
  return `/ea.html?id=${encodeURIComponent(eaId)}`;
}

function navigateToPage(pageKey) {
  const target = PAGE_ROUTES[pageKey] || '/index.html';
  window.location.href = target;
}

let currentSelectedId = null;
let cryptoPollTimer = null;
let isPollingCryptoStatus = false;
let isCreatingCryptoInvoice = false;
let isVerifyingPayPalOrder = false;
let checkoutSessionCounter = 0;

const cooldownTimers = {};

let currentCheckoutState = {
  sessionId: 0,
  productId: null,
  price: null,
  tierName: null,
  paymentId: null,
  buyerEmail: '',
  challengeToken: '',
  verifiedEmail: '',
  verifiedEmailToken: ''
};

const referralVerifyState = {};

function startButtonCooldown(timerKey, btnEl, seconds) {
  if (!btnEl) return;
  if (cooldownTimers[timerKey]) {
    clearInterval(cooldownTimers[timerKey]);
  }
  let remaining = Math.max(1, Number(seconds) || DEFAULT_VERIFY_COOLDOWN_SEC);
  btnEl.disabled = true;
  btnEl.innerHTML = `<i class="fa-regular fa-clock"></i> ${remaining}s`;

  cooldownTimers[timerKey] = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(cooldownTimers[timerKey]);
      delete cooldownTimers[timerKey];
      btnEl.disabled = false;
      btnEl.innerHTML = '<i class="fa-solid fa-envelope-circle-check"></i> Verify';
    } else {
      btnEl.innerHTML = `<i class="fa-regular fa-clock"></i> ${remaining}s`;
    }
  }, 1000);
}

function stopCryptoPolling() {
  if (cryptoPollTimer !== null) {
    clearInterval(cryptoPollTimer);
    cryptoPollTimer = null;
  }
  isPollingCryptoStatus = false;
}

function startCryptoPolling() {
  stopCryptoPolling();
  if (!currentCheckoutState.paymentId) return;
  cryptoPollTimer = setInterval(() => {
    if (!document.getElementById('checkout-modal')?.classList.contains('open')) {
      stopCryptoPolling();
      return;
    }
    if (document.getElementById('crypto-panel')?.classList.contains('hidden')) {
      return;
    }
    checkNowPaymentsStatus({ silent: true });
  }, CRYPTO_POLL_INTERVAL_MS);
}

function isValidEmailFormat(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

async function postJsonApi(routePath, payload) {
  const res = await fetch(apiUrl(routePath), {
    method: 'POST',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const data = await parseJsonSafe(res);
  return { res, data };
}

function initNavigationDrawer() {
  const menuBtn = document.getElementById('menu-btn');
  const closeBtn = document.getElementById('close-btn');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');

  if (menuBtn && sidebar && backdrop) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.add('open');
      backdrop.classList.add('active');
    });
  }

  if (closeBtn && sidebar && backdrop) {
    closeBtn.addEventListener('click', () => {
      sidebar.classList.remove('open');
      backdrop.classList.remove('active');
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      if (sidebar) sidebar.classList.remove('open');
      backdrop.classList.remove('active');
      closeCheckout();
    });
  }
}

function copyTextToClipboard(text, btnEl) {
  if (!text) return;
  const onCopied = () => {
    if (!btnEl) return;
    const orig = btnEl.innerHTML;
    btnEl.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
    setTimeout(() => {
      btnEl.innerHTML = orig;
    }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onCopied).catch(() => {
      fallbackCopy(text);
      onCopied();
    });
  } else {
    fallbackCopy(text);
    onCopied();
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

function showCopyComingSoonNotice(brokerId, brokerName) {
  const noticeEl = document.getElementById(`copy-soon-notice-${brokerId}`);
  if (!noticeEl) return;
  noticeEl.textContent = `${brokerName} copy trading is coming soon.`;
  noticeEl.classList.toggle('hidden');
}

function renderReferralBrokerCard(broker, eaOptionsHtml) {
  if (!referralVerifyState[broker.id]) {
    referralVerifyState[broker.id] = { challengeToken: '', verifiedEmail: '', verifiedEmailToken: '' };
  }

  const isManual = broker.verificationMode === 'manual';

  const helperNote = isManual
    ? 'After clicking Verify & Send EA, status enters Pending Approval (up to 24h) and an email is sent. Your status for this account number and email together stays saved when you return.'
    : '1 Account Number = 1 Lifetime EA (Updates Included)';

  const codeBlockHtml = broker.referralCode
    ? `
      <div class="broker-detail-row">
        <span class="broker-field-label">Referral Code</span>
        <div class="broker-code-inline">
          <code class="broker-code-val">${broker.referralCode}</code>
          <button type="button" class="btn demo broker-copy-btn" onclick="copyTextToClipboard('${broker.referralCode}', this)">
            <i class="fa-regular fa-copy"></i> Copy
          </button>
        </div>
      </div>
    `
    : '';

  return `
    <div class="broker-row-card" id="ref-broker-${broker.id}">
      <div class="broker-row-top">
        <div class="broker-logo-col">
          <div class="broker-logo-frame">
            <img src="${broker.logo}" alt="${broker.name} logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';">
            <span class="broker-logo-fallback" style="display:none;">${broker.name}</span>
          </div>
          <h3 class="broker-title">${broker.name}</h3>
        </div>
        <div class="broker-links-col">
          <div class="broker-register-cta-wrap">
            <a href="${broker.referralUrl}" target="_blank" rel="noopener noreferrer" class="broker-register-cta-btn">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Click here to register
            </a>
          </div>
          ${codeBlockHtml}
        </div>
      </div>
      <form class="broker-claim-form" onsubmit="submitReferralAccountClaim(event, '${broker.id}')">
        <div class="broker-claim-header">
          <h4>Claim Lifetime Referral EA for ${broker.name}</h4>
          <span>${helperNote}</span>
        </div>
        <div class="broker-claim-grid">
          <div class="filter-group">
            <label for="ref-email-${broker.id}">Your Email Address</label>
            <div class="email-verify-row">
              <input type="email" id="ref-email-${broker.id}" placeholder="you@example.com" oninput="onReferralEmailChanged('${broker.id}')" required>
              <button type="button" id="ref-send-code-${broker.id}" class="btn demo verify-action-btn" onclick="sendReferralVerificationCode('${broker.id}')">
                <i class="fa-solid fa-envelope-circle-check"></i> Verify
              </button>
            </div>
          </div>
          <div class="filter-group">
            <label for="ref-account-${broker.id}">${broker.name} Account Number</label>
            <input type="text" id="ref-account-${broker.id}" placeholder="e.g. 8849201" oninput="onReferralInputChanged('${broker.id}')" required>
          </div>
          <div class="filter-group">
            <label for="ref-ea-${broker.id}">Select EA for This Account</label>
            <select id="ref-ea-${broker.id}" onchange="onReferralInputChanged('${broker.id}')" required>
              ${eaOptionsHtml}
            </select>
          </div>
          <div class="broker-claim-submit-wrap">
            <button type="submit" id="ref-submit-${broker.id}" class="btn buy broker-submit-btn" disabled>
              <i class="fa-solid fa-paper-plane"></i> Verify &amp; Send EA
            </button>
          </div>
        </div>

        <div id="ref-code-panel-${broker.id}" class="code-verify-panel hidden">
          <label for="ref-code-input-${broker.id}">Enter 6-Digit Code Sent to Your Email</label>
          <div class="email-verify-row">
            <input type="text" id="ref-code-input-${broker.id}" inputmode="numeric" maxlength="6" placeholder="123456">
            <button type="button" id="ref-confirm-code-${broker.id}" class="btn buy verify-action-btn" onclick="confirmReferralVerificationCode('${broker.id}')">
              Confirm
            </button>
          </div>
        </div>

        <div id="ref-verify-status-${broker.id}" class="email-verify-status hidden" aria-live="polite"></div>
        <div id="ref-status-${broker.id}" class="broker-claim-status hidden" aria-live="polite"></div>
      </form>
    </div>
  `;
}

function initReferralBrokers() {
  const autoContainer = document.getElementById('referral-auto-brokers-list');
  const manualContainer = document.getElementById('referral-manual-brokers-list');
  if (!autoContainer || !manualContainer) return;

  const eaOptionsHtml = EAPRODUCTS.map(ea =>
    `<option value="${ea.id}" ${ea.live ? '' : 'disabled'}>${ea.name}${ea.live ? ` (${ea.pair})` : ' (Coming Soon)'}</option>`
  ).join('');

  const brokersSorted = getSortedBrokersAlphabetically();
  const autoBrokers = brokersSorted.filter(b => b.verificationMode === 'automatic');
  const manualBrokers = brokersSorted.filter(b => b.verificationMode === 'manual');

  autoContainer.innerHTML = autoBrokers.map(b => renderReferralBrokerCard(b, eaOptionsHtml)).join('');
  manualContainer.innerHTML = manualBrokers.map(b => renderReferralBrokerCard(b, eaOptionsHtml)).join('');
}

function setVerifyStatusEl(el, text, mode) {
  if (!el) return;
  el.className = `email-verify-status ${mode || ''}`;
  el.textContent = text;
  el.classList.remove('hidden');
}

function onReferralInputChanged(brokerId) {
  const statusEl = document.getElementById(`ref-status-${brokerId}`);
  if (statusEl) {
    statusEl.classList.add('hidden');
    statusEl.textContent = '';
  }
}

function onReferralEmailChanged(brokerId) {
  onReferralInputChanged(brokerId);
  const emailVal = (document.getElementById(`ref-email-${brokerId}`)?.value || '').trim().toLowerCase();
  const st = referralVerifyState[brokerId] || {};
  if (st.verifiedEmail && st.verifiedEmail !== emailVal) {
    referralVerifyState[brokerId] = { challengeToken: '', verifiedEmail: '', verifiedEmailToken: '' };
    const submitBtn = document.getElementById(`ref-submit-${brokerId}`);
    if (submitBtn) submitBtn.disabled = true;
    setVerifyStatusEl(
      document.getElementById(`ref-verify-status-${brokerId}`),
      'Email changed — click Verify to confirm this email address.',
      'is-info'
    );
  }
}

async function sendReferralVerificationCode(brokerId) {
  const emailInput = document.getElementById(`ref-email-${brokerId}`);
  const sendBtn = document.getElementById(`ref-send-code-${brokerId}`);
  const codePanel = document.getElementById(`ref-code-panel-${brokerId}`);
  const statusEl = document.getElementById(`ref-verify-status-${brokerId}`);

  const email = (emailInput?.value || '').trim().toLowerCase();
  if (!isValidEmailFormat(email)) {
    setVerifyStatusEl(statusEl, 'Please enter a valid email address first.', 'is-error');
    emailInput?.focus();
    return;
  }

  sendBtn.disabled = true;
  sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
  setVerifyStatusEl(statusEl, 'Sending 6-digit verification code...', 'is-info');

  let startedCooldown = false;

  try {
    const { res, data } = await postJsonApi('/api/email/send-code', {
      email,
      purpose: 'referral',
      contextId: brokerId
    });
    if (res.ok && data.success) {
      referralVerifyState[brokerId] = {
        challengeToken: data.challengeToken,
        verifiedEmail: '',
        verifiedEmailToken: ''
      };
      const submitBtn = document.getElementById(`ref-submit-${brokerId}`);
      if (submitBtn) submitBtn.disabled = true;
      codePanel?.classList.remove('hidden');
      document.getElementById(`ref-code-input-${brokerId}`)?.focus();
      setVerifyStatusEl(statusEl, data.message || `Code sent to ${email}. Enter it above.`, 'is-info');
      startButtonCooldown(`ref-${brokerId}`, sendBtn, data.cooldownSec || DEFAULT_VERIFY_COOLDOWN_SEC);
      startedCooldown = true;
    } else if (res.status === 429 && data.retryAfterSec) {
      setVerifyStatusEl(statusEl, data.message, 'is-error');
      startButtonCooldown(`ref-${brokerId}`, sendBtn, data.retryAfterSec);
      startedCooldown = true;
    } else {
      setVerifyStatusEl(statusEl, data.message || `Verification request failed (${res.status}).`, 'is-error');
    }
  } catch (err) {
    setVerifyStatusEl(statusEl, `Connection error (${err.message || 'request blocked or unreachable'}).`, 'is-error');
  } finally {
    if (!startedCooldown && !cooldownTimers[`ref-${brokerId}`]) {
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<i class="fa-solid fa-envelope-circle-check"></i> Verify';
    }
  }
}

async function confirmReferralVerificationCode(brokerId) {
  const email = (document.getElementById(`ref-email-${brokerId}`)?.value || '').trim().toLowerCase();
  const code = (document.getElementById(`ref-code-input-${brokerId}`)?.value || '').trim();
  const confirmBtn = document.getElementById(`ref-confirm-code-${brokerId}`);
  const statusEl = document.getElementById(`ref-verify-status-${brokerId}`);
  const st = referralVerifyState[brokerId] || {};

  if (!st.challengeToken) {
    setVerifyStatusEl(statusEl, 'Click Verify first to request a code.', 'is-error');
    return;
  }
  if (!/^\d{6}$/.test(code)) {
    setVerifyStatusEl(statusEl, 'Enter the 6-digit code from your email.', 'is-error');
    return;
  }

  confirmBtn.disabled = true;
  confirmBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

  try {
    const { res, data } = await postJsonApi('/api/email/verify-code', {
      email,
      code,
      challengeToken: st.challengeToken
    });
    if (res.ok && data.success) {
      referralVerifyState[brokerId].verifiedEmail = email;
      referralVerifyState[brokerId].verifiedEmailToken = data.verifiedEmailToken;
      document.getElementById(`ref-code-panel-${brokerId}`)?.classList.add('hidden');
      const submitBtn = document.getElementById(`ref-submit-${brokerId}`);
      if (submitBtn) submitBtn.disabled = false;
      setVerifyStatusEl(statusEl, `Verified: ${email}`, 'is-verified');
    } else {
      setVerifyStatusEl(statusEl, data.message || `Invalid code (${res.status}).`, 'is-error');
    }
  } catch (err) {
    setVerifyStatusEl(statusEl, `Connection error (${err.message || 'request blocked or unreachable'}).`, 'is-error');
  } finally {
    confirmBtn.disabled = false;
    confirmBtn.innerHTML = 'Confirm';
  }
}

async function submitReferralAccountClaim(event, brokerId) {
  event.preventDefault();
  const emailInput = document.getElementById(`ref-email-${brokerId}`);
  const accountInput = document.getElementById(`ref-account-${brokerId}`);
  const eaSelect = document.getElementById(`ref-ea-${brokerId}`);
  const submitBtn = document.getElementById(`ref-submit-${brokerId}`);
  const statusEl = document.getElementById(`ref-status-${brokerId}`);
  const verifyStatusEl = document.getElementById(`ref-verify-status-${brokerId}`);

  const email = (emailInput?.value || '').trim().toLowerCase();
  const accountNumber = (accountInput?.value || '').trim();
  const productId = eaSelect?.value || '';
  const st = referralVerifyState[brokerId] || {};

  if (!email || !accountNumber || !productId) return;

  if (!st.verifiedEmailToken || st.verifiedEmail !== email) {
    setVerifyStatusEl(verifyStatusEl, 'Please verify your email with the 6-digit code before claiming.', 'is-error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking Referral...';
  statusEl.className = 'broker-claim-status is-pending';
  statusEl.textContent = 'Checking referral status & account registration...';
  statusEl.classList.remove('hidden');

  try {
    const { res, data } = await postJsonApi('/api/referral/claim-ea', {
      brokerId,
      email,
      accountNumber,
      productId,
      verifiedEmailToken: st.verifiedEmailToken
    });

    if (res.ok && data.success) {
      if (data.status === 'PENDING_APPROVAL') {
        statusEl.className = 'broker-claim-status is-pending';
        statusEl.innerHTML = `
          <span><strong>Status: Pending Approval</strong> — ${data.message || 'Please wait up to 24 hours. If approved, your EA will be sent to your email automatically, and your status for this account number and email together will not be lost if you leave and come back later.'}</span>
        `;
      } else {
        const selectedEa = EAPRODUCTS.find(item => item.id === productId);
        statusEl.className = 'broker-claim-status is-success';
        statusEl.innerHTML = `
          <span>${data.message || 'Referral verified! Your EA has been sent to your email.'}</span>
          <div class="broker-claim-actions-group">
            ${data.downloadUrl ? `<a href="${data.downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn demo broker-inline-dl"><i class="fa-solid fa-download"></i> Download .ex5</a>` : ''}
          </div>
        `;
        triggerTrustpilotWebsiteInvitation({
          recipientEmail: email,
          referenceId: data.licenseKey || `REF-${brokerId}-${accountNumber}`,
          productName: selectedEa ? selectedEa.name : productId,
          tags: ['referral', brokerId]
        });
      }
    } else if (data.status === 'DENIED') {
      statusEl.className = 'broker-claim-status is-error';
      statusEl.innerHTML = `<span><strong>Status: Denied</strong> — ${data.message || 'This referral account was not approved.'}</span>`;
    } else {
      statusEl.className = 'broker-claim-status is-error';
      statusEl.textContent = data.message || 'Unable to verify referral account.';
    }
  } catch (err) {
    statusEl.className = 'broker-claim-status is-error';
    statusEl.textContent = `Connection error (${err.message || 'could not verify your referral account'}).`;
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Verify &amp; Send EA';
  }
}

function initCopyTradeBrokers() {
  const container = document.getElementById('copy-trade-brokers-list');
  if (!container) return;

  const copyBrokers = getSortedBrokersAlphabetically().filter(b => b.supportsCopyTrade);

  container.innerHTML = copyBrokers.map(broker => {
    const safeName = broker.name.replace(/'/g, "\\'");
    return `
      <div class="broker-row-card" id="copy-broker-${broker.id}">
        <div class="broker-row-top">
          <div class="broker-logo-col">
            <div class="broker-logo-frame">
              <img src="${broker.logo}" alt="${broker.name} logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';">
              <span class="broker-logo-fallback" style="display:none;">${broker.name}</span>
            </div>
            <h3 class="broker-title">${broker.name}</h3>
          </div>
          <div class="broker-links-col">
            <p class="broker-copy-note">${broker.copyNote}</p>
            <div>
              <button type="button" class="btn demo broker-copy-btn" onclick="showCopyComingSoonNotice('${broker.id}', '${safeName}')">
                <i class="fa-regular fa-clock"></i> Coming Soon
              </button>
            </div>
          </div>
        </div>
        <div id="copy-soon-notice-${broker.id}" class="copy-soon-feedback hidden" role="status" aria-live="polite"></div>
      </div>
    `;
  }).join('');
}

function toggleFilterDrawer(forceOpen) {
  const drawer = document.getElementById('filter-drawer');
  const btn = document.getElementById('filter-toggle-btn');
  const chevron = document.getElementById('filter-chevron');
  if (!drawer || !btn) return;
  const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !drawer.classList.contains('open');
  drawer.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
  if (chevron) {
    chevron.classList.toggle('rotated', isOpen);
  }
}

function updateActiveFilterBadge() {
  const badge = document.getElementById('active-filter-count');
  if (!badge) return;
  const nameQuery = (document.getElementById('filter-name')?.value || '').trim();
  const strategyVal = document.getElementById('filter-strategy')?.value || 'all';
  const pairVal = document.getElementById('filter-pair')?.value || 'all';
  const budgetVal = document.getElementById('filter-budget')?.value || 'all';

  let count = 0;
  if (nameQuery) count += 1;
  if (strategyVal !== 'all') count += 1;
  if (pairVal !== 'all') count += 1;
  if (budgetVal !== 'all') count += 1;

  badge.textContent = String(count);
  badge.classList.toggle('hidden', count === 0);
}

function renderSpotlightEA(index) {
  const container = document.getElementById('home-ea-spotlight');
  if (!container || !EAPRODUCTS.length) return;
  const ea = EAPRODUCTS[index % EAPRODUCTS.length];
  container.innerHTML = `
    <div class="floating-ea-photo-wrap">
      <img src="${ea.img}" alt="${ea.name}">
    </div>
    <div class="floating-ea-words">
      <span class="floating-ea-type">${ea.strategyType}</span>
      <span class="floating-ea-name">${ea.name}</span>
      <span class="floating-ea-short-desc">${ea.shortDesc}</span>
    </div>
  `;
}

function initHomeSpotlightRotator() {
  const container = document.getElementById('home-ea-spotlight');
  if (!container || !EAPRODUCTS.length) return;
  let idx = 0;
  renderSpotlightEA(idx);
  setInterval(() => {
    idx = (idx + 1) % EAPRODUCTS.length;
    renderSpotlightEA(idx);
  }, 5000);
}

function initHomeLiveness() {
  const stream = document.getElementById('ea-icon-stream');
  if (!stream) return;
  const repeatedIcons = [...EAPRODUCTS, ...EAPRODUCTS, ...EAPRODUCTS];
  stream.innerHTML = repeatedIcons.map(ea => {
    if (ea.live) {
      return `
        <a href="${getEaUrl(ea.id)}" class="ea-drift-icon is-live is-clickable" style="text-decoration: none;" title="Open ${ea.name}">
          <img src="${ea.img}" alt="${ea.name}">
          <span class="ea-drift-text">
            <span class="ea-drift-name">${ea.name}</span>
            <span class="ea-drift-pair">${ea.pair} &middot; Live</span>
          </span>
        </a>
      `;
    }
    return `
      <a href="/products.html" class="ea-drift-icon is-coming-soon is-clickable" style="text-decoration: none;" title="${ea.name} (Coming Soon)">
        <img src="${ea.img}" alt="${ea.name}">
        <span class="ea-drift-text">
          <span class="ea-drift-name">${ea.name}</span>
          <span class="ea-drift-pair">${ea.pair} &middot; Soon</span>
        </span>
      </a>
    `;
  }).join('');
}

function initReferralHomeLiveness() {
  const grid = document.getElementById('broker-stationary-grid');
  if (!grid) return;
  const brokersSorted = getSortedBrokersAlphabetically();
  grid.innerHTML = brokersSorted.map(broker => {
    const modeText = broker.verificationMode === 'automatic' ? 'Auto Verified' : 'Manual &middot; 24h';
    return `
      <div class="broker-stationary-card">
        <span class="broker-stationary-square">
          <img src="${broker.logo}" alt="${broker.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';">
          <span class="broker-square-fallback" style="display:none;">${broker.name.slice(0, 2).toUpperCase()}</span>
        </span>
        <span class="broker-stationary-meta">
          <span class="broker-stationary-name">${broker.name}</span>
          <span class="broker-stationary-mode">${modeText}</span>
        </span>
      </div>
    `;
  }).join('');
}

function initFooterEAList() {
  const listEl = document.getElementById('footer-ea-list');
  if (!listEl) return;
  listEl.innerHTML = EAPRODUCTS.map(ea => {
    if (ea.live) {
      return `
        <li>
          <a href="${getEaUrl(ea.id)}" class="footer-ea-link">
            <span>${ea.name}</span>
            <span class="footer-ea-tag live-tag">Live</span>
          </a>
        </li>
      `;
    }
    return `
      <li>
        <a href="/products.html" class="footer-ea-link is-muted">
          <span>${ea.name}</span>
          <span class="footer-ea-tag soon-tag">Soon</span>
        </a>
      </li>
    `;
  }).join('');
}

function showPurchasePulse(amount) {
  const toastEl = document.getElementById('purchase-pulse-toast');
  const toastTextEl = document.getElementById('purchase-pulse-text');
  if (!toastEl || !toastTextEl) return;
  const formatted = Number(amount).toFixed(2);
  toastTextEl.textContent = `A purchase of $${formatted} has been made`;
  toastEl.classList.remove('visible');
  void toastEl.offsetWidth;
  toastEl.classList.add('visible');
  clearTimeout(showPurchasePulse._timer);
  showPurchasePulse._timer = setTimeout(() => {
    toastEl.classList.remove('visible');
  }, 4500);
}

function renderProducts(productsToRender) {
  const container = document.getElementById('products-grid-container');
  if (!container) return;
  if (productsToRender.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #44443c; padding: 3rem;">No Expert Advisors match your selected filter criteria.</p>`;
    return;
  }
  container.innerHTML = productsToRender.map(ea => {
    if (!ea.live) {
      return `
        <div class="ea-card coming-soon-card">
          <div class="ea-card-body">
            <div class="ea-card-top-row">
              <span class="ea-badge-pill coming-soon-badge">Coming Soon</span>
            </div>
            <div class="ea-card-img-wrap bw-tv-img">
              <img src="${ea.img}" alt="${ea.name}">
            </div>
            <h3>${ea.name}</h3>
            <div class="ea-meta-tags">
              <span class="meta-tag"><i class="fa-solid fa-coins"></i> ${ea.pair}</span>
              <span class="meta-tag strategy-type"><i class="fa-solid fa-robot"></i> ${ea.strategyType}</span>
            </div>
            <p class="ea-card-desc">${ea.desc}</p>
            <div class="ea-card-footer">
              <span class="ea-card-price coming-soon-price">Coming Soon</span>
              <span class="dynamic-action-pill coming-soon-pill">Coming Soon</span>
            </div>
          </div>
        </div>
      `;
    }
    const detailHref = getEaUrl(ea.id);
    return `
      <div class="ea-card" onclick="window.location.href='${detailHref}'">
        <div class="ea-card-body">
          <div class="ea-card-top-row">
            <span class="ea-badge-pill">${ea.badge}</span>
          </div>
          <div class="ea-card-img-wrap">
            <img src="${ea.img}" alt="${ea.name}">
          </div>
          <h3>${ea.name}</h3>
          <div class="ea-meta-tags">
            <span class="meta-tag"><i class="fa-solid fa-coins"></i> ${ea.pair}</span>
            <span class="meta-tag strategy-type"><i class="fa-solid fa-robot"></i> ${ea.strategyType}</span>
          </div>
          <p class="ea-card-desc">${ea.desc}</p>
          <div class="ea-card-footer">
            <span class="ea-card-price">$${ea.priceOnce}</span>
            <a href="${detailHref}" class="dynamic-action-pill" onclick="event.stopPropagation();">View Product <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterProducts() {
  const nameQuery = (document.getElementById('filter-name')?.value || '').toLowerCase();
  const strategyVal = document.getElementById('filter-strategy')?.value || 'all';
  const pairVal = document.getElementById('filter-pair')?.value || 'all';
  const budgetVal = document.getElementById('filter-budget')?.value || 'all';

  const filtered = EAPRODUCTS.filter(ea => {
    const matchesName = ea.name.toLowerCase().includes(nameQuery) || ea.desc.toLowerCase().includes(nameQuery);
    const matchesStrategy = strategyVal === 'all' || ea.strategyType === strategyVal;
    const matchesPair = pairVal === 'all' || ea.pair === pairVal;
    let matchesBudget = true;
    if (budgetVal === '0-150') {
      matchesBudget = ea.numericPrice <= 150;
    } else if (budgetVal === '151-200') {
      matchesBudget = ea.numericPrice > 150 && ea.numericPrice <= 200;
    } else if (budgetVal === '201-500') {
      matchesBudget = ea.numericPrice > 200 && ea.numericPrice <= 500;
    }
    return matchesName && matchesStrategy && matchesPair && matchesBudget;
  });

  updateActiveFilterBadge();
  renderProducts(filtered);
}

function resetFilters() {
  const nameEl = document.getElementById('filter-name');
  const strategyEl = document.getElementById('filter-strategy');
  const pairEl = document.getElementById('filter-pair');
  const budgetEl = document.getElementById('filter-budget');
  if (nameEl) nameEl.value = '';
  if (strategyEl) strategyEl.value = 'all';
  if (pairEl) pairEl.value = 'all';
  if (budgetEl) budgetEl.value = 'all';
  updateActiveFilterBadge();
  renderProducts(EAPRODUCTS);
}

function formatBalanceUsd(val) {
  const num = Number(val || 0);
  const absFormatted = Math.abs(num).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return num < 0 ? `-$${absFormatted}` : `$${absFormatted}`;
}

function renderMyfxbookGrowthChart(points, meta = {}) {
  const chartWrap = document.getElementById('myfxbook-chart-wrap');
  if (!chartWrap) return;

  if (!Array.isArray(points) || points.length === 0) {
    chartWrap.innerHTML = `<div class="myfxbook-chart-loading">No daily balance points available yet on Myfxbook.</div>`;
    return;
  }

  const rawStart =
    meta.initialBalance ??
    meta.startingBalance ??
    meta.balanceStart ??
    points[0]?.initialBalance ??
    points[0]?.startingBalance ??
    points[0]?.balance ??
    0;

  let currentBalance = Number(rawStart) || 0;

  const balanceSeries = points.map((pt, idx) => {
    if (typeof pt.balance === 'number') {
      currentBalance = Number(pt.balance);
    } else {
      const pnl = Number(pt.profit ?? pt.dailyProfit ?? pt.change ?? pt.growth ?? 0);
      currentBalance += pnl;
    }

    return {
      date: pt.date || `Day ${idx + 1}`,
      balance: Number(currentBalance.toFixed(2))
    };
  });

  const normalized = balanceSeries.length === 1
    ? [{ date: balanceSeries[0].date, balance: Number(rawStart) || 0 }, balanceSeries[0]]
    : balanceSeries;

  const width = 460;
  const height = 152;
  const padLeft = 58;
  const padRight = 10;
  const padTop = 12;
  const padBottom = 22;

  const values = normalized.map((p) => p.balance);
  let minVal = Math.min(...values);
  let maxVal = Math.max(...values);
  if (maxVal === minVal) {
    minVal = minVal - 10;
    maxVal = maxVal + 10;
  }

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const coords = normalized.map((pt, idx) => {
    const x = padLeft + (idx / Math.max(1, normalized.length - 1)) * plotW;
    const ratio = (pt.balance - minVal) / (maxVal - minVal);
    const y = padTop + plotH - ratio * plotH;
    return {
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      date: pt.date,
      balance: pt.balance
    };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${padTop + plotH} L ${coords[0].x} ${padTop + plotH} Z`;
  const lastPt = coords[coords.length - 1];
  const firstDate = normalized[0].date;
  const lastDate = normalized[normalized.length - 1].date;
  const midVal = (maxVal + minVal) / 2;

  chartWrap.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="myfxbook-svg-chart" role="img" aria-label="Myfxbook Balance Curve">
      <defs>
        <linearGradient id="mfxGrowthFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <line x1="${padLeft}" y1="${padTop}" x2="${width - padRight}" y2="${padTop}" stroke="rgba(148,163,184,0.18)" stroke-dasharray="3 3" />
      <line x1="${padLeft}" y1="${padTop + plotH / 2}" x2="${width - padRight}" y2="${padTop + plotH / 2}" stroke="rgba(148,163,184,0.18)" stroke-dasharray="3 3" />
      <line x1="${padLeft}" y1="${padTop + plotH}" x2="${width - padRight}" y2="${padTop + plotH}" stroke="rgba(148,163,184,0.28)" />

      <text x="2" y="${padTop + 4}" fill="#bae6fd" font-size="9" font-family="IBM Plex Mono, monospace">${formatBalanceUsd(maxVal)}</text>
      <text x="2" y="${padTop + plotH / 2 + 3}" fill="#bae6fd" font-size="9" font-family="IBM Plex Mono, monospace">${formatBalanceUsd(midVal)}</text>
      <text x="2" y="${padTop + plotH}" fill="#bae6fd" font-size="9" font-family="IBM Plex Mono, monospace">${formatBalanceUsd(minVal)}</text>

      <path d="${areaPath}" fill="url(#mfxGrowthFill)" />
      <path d="${linePath}" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${lastPt.x}" cy="${lastPt.y}" r="3.6" fill="#4ade80" stroke="#071426" stroke-width="1.5" />

      <text x="${padLeft}" y="${height - 5}" fill="#94a3b8" font-size="9" font-family="IBM Plex Mono, monospace">${firstDate}</text>
      <text x="${width - padRight}" y="${height - 5}" text-anchor="end" fill="#94a3b8" font-size="9" font-family="IBM Plex Mono, monospace">${lastDate}</text>
    </svg>
  `;
}

async function loadMyfxbookLivePerformance(ea) {
  const gainEl = document.getElementById('metric-gain');
  const dailyEl = document.getElementById('metric-daily');
  const monthlyEl = document.getElementById('metric-monthly');
  const ddEl = document.getElementById('metric-dd');
  const updatedEl = document.getElementById('myfxbook-chart-updated');
  const livePill = document.getElementById('myfxbook-live-pill');

  if (gainEl) gainEl.innerText = ea.gain || '--';
  if (dailyEl) dailyEl.innerText = ea.daily || '--';
  if (monthlyEl) monthlyEl.innerText = ea.monthly || '--';
  if (ddEl) ddEl.innerText = ea.dd || '--';

  if (!ea.myfxbookAccountId) {
    if (updatedEl) updatedEl.innerText = 'Audited statement';
    renderMyfxbookGrowthChart([]);
    return;
  }

  if (updatedEl) updatedEl.innerText = 'Syncing Myfxbook...';
  if (livePill) livePill.innerText = 'SYNCING';

  try {
    const res = await fetch(
      apiUrl(`/api/myfxbook/stats?accountId=${encodeURIComponent(ea.myfxbookAccountId)}`),
      { method: 'GET', mode: 'cors', headers: { Accept: 'application/json' } }
    );
    const data = await parseJsonSafe(res);
    if (currentSelectedId !== ea.id) return;

    if (res.ok && data.success) {
      if (gainEl) gainEl.innerText = data.gain || '--';
      if (dailyEl) dailyEl.innerText = data.daily || '--';
      if (monthlyEl) monthlyEl.innerText = data.monthly || '--';
      if (ddEl) ddEl.innerText = data.drawdown || '--';
      if (livePill) livePill.innerText = 'LIVE';
      if (updatedEl) {
        updatedEl.innerText = data.lastUpdateDate ? `Updated ${data.lastUpdateDate}` : 'Live Myfxbook feed';
      }
      renderMyfxbookGrowthChart(data.chartPoints || [], data);
    } else {
      if (livePill) livePill.innerText = 'MYFXBOOK';
      if (updatedEl) updatedEl.innerText = 'View full statement below';
      renderMyfxbookGrowthChart([]);
    }
  } catch {
    if (currentSelectedId !== ea.id) return;
    if (livePill) livePill.innerText = 'MYFXBOOK';
    if (updatedEl) updatedEl.innerText = 'View full statement below';
    renderMyfxbookGrowthChart([]);
  }
}

function initEaDetailPage() {
  if (document.body.dataset.page !== 'ea-detail') return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = (params.get('id') || 'glisten-bars').trim();
  const ea = EAPRODUCTS.find(item => item.id === requestedId && item.live) || EAPRODUCTS.find(item => item.live);

  if (!ea) {
    navigateToPage('products');
    return;
  }

  currentSelectedId = ea.id;
  document.title = `${ea.name} | Tradoquent`;
  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) { canonicalEl = document.createElement('link'); canonicalEl.rel = 'canonical'; document.head.appendChild(canonicalEl); }
  canonicalEl.href = `https://tradoquent.com/ea.html?id=${encodeURIComponent(ea.id)}`;

  const badgeEl = document.getElementById('detail-badge');
  if (badgeEl) {
    badgeEl.className = 'ea-badge-pill detail-xau-tag';
    badgeEl.innerHTML = `<i class="fa-solid fa-coins"></i> ${ea.pair} &middot; ${ea.badge}`;
  }
  const imgEl = document.getElementById('detail-img');
  const titleEl = document.getElementById('detail-title');
  const descEl = document.getElementById('detail-desc');
  if (imgEl) imgEl.src = ea.img;
  if (titleEl) titleEl.innerText = ea.name;
  if (descEl) descEl.innerText = ea.desc;

  const mfxLink = document.getElementById('myfxbook-link-card');
  const mfxSub = document.getElementById('myfxbook-verify-sub');
  if (mfxLink) {
    mfxLink.href = ea.myfxbookUrl || 'https://www.myfxbook.com/portfolio/glisten-bars-cents/12356141';
  }
  if (mfxSub) {
    mfxSub.textContent = ea.myfxbookAccountId
      ? `Opens audited Myfxbook portfolio #${ea.myfxbookAccountId}`
      : `Audited ${ea.pair} statement for ${ea.name}`;
  }

  loadMyfxbookLivePerformance(ea);

  const charContainer = document.getElementById('characteristics-container');
  if (charContainer) {
    charContainer.innerHTML = ea.characteristics.map(c => `
      <div class="floating-rule-card ${c.type}">
        <i class="fa-solid ${c.type === 'dos' ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i>
        <span>${c.text}</span>
      </div>
    `).join('');
  }

  const pricingStack = document.getElementById('pricing-options-stack');
  if (pricingStack) {
    pricingStack.innerHTML = `
      <div class="price-tier-row">
        <div class="tier-info-left">
          <span class="tier-title-label">Free Demo Version</span>
          <span class="tier-price-val free">$0.00</span>
        </div>
        <div class="tier-btn-right">
          <a href="${apiUrl(`/api/download-demo/${ea.id}`)}" class="btn demo"><i class="fa-solid fa-download"></i> Demo</a>
        </div>
      </div>
      <div class="price-tier-row">
        <div class="tier-info-left">
          <span class="tier-title-label">Monthly</span>
          <span class="tier-price-val">$${ea.priceMonthly} / mo</span>
        </div>
        <div class="tier-btn-right">
          <button type="button" class="btn buy" onclick="openCheckout('${ea.id}', '${ea.priceMonthly}', 'Monthly Subscription')"><i class="fa-solid fa-shield-halved"></i> Subscribe</button>
        </div>
      </div>
      <div class="price-tier-row">
        <div class="tier-info-left">
          <span class="tier-title-label">3 Months</span>
          <span class="tier-price-val">$${ea.price3Months}</span>
        </div>
        <div class="tier-btn-right">
          <button type="button" class="btn buy" onclick="openCheckout('${ea.id}', '${ea.price3Months}', '3 Months Subscription')"><i class="fa-solid fa-shield-halved"></i> Subscribe</button>
        </div>
      </div>
      <div class="price-tier-row">
        <div class="tier-info-left">
          <span class="tier-title-label">6 Months</span>
          <span class="tier-price-val">$${ea.price6Months}</span>
        </div>
        <div class="tier-btn-right">
          <button type="button" class="btn buy" onclick="openCheckout('${ea.id}', '${ea.price6Months}', '6 Months Subscription')"><i class="fa-solid fa-shield-halved"></i> Subscribe</button>
        </div>
      </div>
      <div class="price-tier-row">
        <div class="tier-info-left">
          <span class="tier-title-label">1 Year</span>
          <span class="tier-price-val">$${ea.price1Year}</span>
        </div>
        <div class="tier-btn-right">
          <button type="button" class="btn buy" onclick="openCheckout('${ea.id}', '${ea.price1Year}', '1 Year Subscription')"><i class="fa-solid fa-shield-halved"></i> Subscribe</button>
        </div>
      </div>
      <div class="price-tier-row">
        <div class="tier-info-left">
          <span class="tier-title-label">Lifetime Access</span>
          <span class="tier-price-val">$${ea.priceOnce}</span>
        </div>
        <div class="tier-btn-right">
          <button type="button" class="btn buy" onclick="openCheckout('${ea.id}', '${ea.priceOnce}', 'Lifetime License')"><i class="fa-solid fa-shield-halved"></i> Buy Now</button>
        </div>
      </div>
    `;
  }
}

function setCheckoutGateUnlocked(unlocked) {
  const gate = document.getElementById('checkout-payment-gate');
  if (!gate) return;
  gate.classList.toggle('is-unlocked', Boolean(unlocked));
}

function setCryptoError(message) {
  const errEl = document.getElementById('crypto-error-banner');
  if (!errEl) return;
  if (!message) {
    errEl.textContent = '';
    errEl.classList.add('hidden');
    return;
  }
  errEl.textContent = message;
  errEl.classList.remove('hidden');
}

function onCheckoutEmailInput() {
  const emailVal = (document.getElementById('checkout-email')?.value || '').trim().toLowerCase();
  if (currentCheckoutState.verifiedEmail && currentCheckoutState.verifiedEmail !== emailVal) {
    stopCryptoPolling();
    currentCheckoutState.challengeToken = '';
    currentCheckoutState.verifiedEmail = '';
    currentCheckoutState.verifiedEmailToken = '';
    currentCheckoutState.buyerEmail = '';
    currentCheckoutState.paymentId = null;
    setCheckoutGateUnlocked(false);
    setVerifyStatusEl(
      document.getElementById('checkout-verify-status'),
      'Email changed — click Verify to confirm this email before paying.',
      'is-info'
    );
  }
}

async function sendCheckoutVerificationCode() {
  const emailInput = document.getElementById('checkout-email');
  const sendBtn = document.getElementById('checkout-send-code-btn');
  const codePanel = document.getElementById('checkout-code-panel');
  const statusEl = document.getElementById('checkout-verify-status');

  const email = (emailInput?.value || '').trim().toLowerCase();
  if (!isValidEmailFormat(email)) {
    setVerifyStatusEl(statusEl, 'Please enter a valid email address first.', 'is-error');
    emailInput?.focus();
    return;
  }

  sendBtn.disabled = true;
  sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
  setVerifyStatusEl(statusEl, 'Sending 6-digit verification code...', 'is-info');

  let startedCooldown = false;

  try {
    const { res, data } = await postJsonApi('/api/email/send-code', {
      email,
      purpose: 'checkout',
      contextId: currentCheckoutState.productId || ''
    });
    if (res.ok && data.success) {
      currentCheckoutState.challengeToken = data.challengeToken;
      currentCheckoutState.verifiedEmail = '';
      currentCheckoutState.verifiedEmailToken = '';
      setCheckoutGateUnlocked(false);
      codePanel?.classList.remove('hidden');
      document.getElementById('checkout-code-input')?.focus();
      setVerifyStatusEl(statusEl, data.message || `Code sent to ${email}. Enter it above.`, 'is-info');
      startButtonCooldown('checkout-send', sendBtn, data.cooldownSec || DEFAULT_VERIFY_COOLDOWN_SEC);
      startedCooldown = true;
    } else if (res.status === 429 && data.retryAfterSec) {
      setVerifyStatusEl(statusEl, data.message, 'is-error');
      startButtonCooldown('checkout-send', sendBtn, data.retryAfterSec);
      startedCooldown = true;
    } else {
      setVerifyStatusEl(statusEl, data.message || `Verification request failed (${res.status}).`, 'is-error');
    }
  } catch (err) {
    setVerifyStatusEl(statusEl, `Connection error (${err.message || 'request blocked or unreachable'}).`, 'is-error');
  } finally {
    if (!startedCooldown && !cooldownTimers['checkout-send']) {
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<i class="fa-solid fa-envelope-circle-check"></i> Verify';
    }
  }
}

async function confirmCheckoutVerificationCode() {
  const email = (document.getElementById('checkout-email')?.value || '').trim().toLowerCase();
  const code = (document.getElementById('checkout-code-input')?.value || '').trim();
  const confirmBtn = document.getElementById('checkout-confirm-code-btn');
  const statusEl = document.getElementById('checkout-verify-status');

  if (!currentCheckoutState.challengeToken) {
    setVerifyStatusEl(statusEl, 'Click Verify first to request a code.', 'is-error');
    return;
  }
  if (!/^\d{6}$/.test(code)) {
    setVerifyStatusEl(statusEl, 'Enter the 6-digit code from your email.', 'is-error');
    return;
  }

  confirmBtn.disabled = true;
  confirmBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

  try {
    const { res, data } = await postJsonApi('/api/email/verify-code', {
      email,
      code,
      challengeToken: currentCheckoutState.challengeToken
    });
    if (res.ok && data.success) {
      currentCheckoutState.buyerEmail = email;
      currentCheckoutState.verifiedEmail = email;
      currentCheckoutState.verifiedEmailToken = data.verifiedEmailToken;
      document.getElementById('checkout-code-panel')?.classList.add('hidden');
      setCheckoutGateUnlocked(true);
      setVerifyStatusEl(statusEl, `Verified: ${email} — payment options unlocked.`, 'is-verified');
    } else {
      setVerifyStatusEl(statusEl, data.message || `Invalid code (${res.status}).`, 'is-error');
    }
  } catch (err) {
    setVerifyStatusEl(statusEl, `Connection error (${err.message || 'request blocked or unreachable'}).`, 'is-error');
  } finally {
    confirmBtn.disabled = false;
    confirmBtn.innerHTML = 'Confirm';
  }
}

function getValidatedBuyerEmail() {
  const input = document.getElementById('checkout-email');
  const email = (input?.value || '').trim().toLowerCase();
  const isValid = isValidEmailFormat(email);
  if (!isValid || !currentCheckoutState.verifiedEmailToken || currentCheckoutState.verifiedEmail !== email) {
    setVerifyStatusEl(
      document.getElementById('checkout-verify-status'),
      'Please verify your email with the 6-digit code first.',
      'is-error'
    );
    input?.focus();
    return null;
  }
  currentCheckoutState.buyerEmail = email;
  return email;
}

function switchPaymentMethod(method) {
  const tabPaypal = document.getElementById('tab-paypal');
  const tabCrypto = document.getElementById('tab-crypto');
  const paypalPanel = document.getElementById('paypal-panel');
  const cryptoPanel = document.getElementById('crypto-panel');

  setCryptoError('');

  if (method === 'crypto') {
    tabPaypal.classList.remove('active');
    tabCrypto.classList.add('active');
    paypalPanel.classList.add('hidden');
    cryptoPanel.classList.remove('hidden');
    if (currentCheckoutState.paymentId && !document.getElementById('crypto-invoice-box')?.classList.contains('hidden')) {
      startCryptoPolling();
    }
  } else {
    stopCryptoPolling();
    tabCrypto.classList.remove('active');
    tabPaypal.classList.add('active');
    cryptoPanel.classList.add('hidden');
    paypalPanel.classList.remove('hidden');
  }
}

function restorePayPalFormAfterError(message) {
  document.getElementById('loading-spinner').classList.add('hidden');
  document.getElementById('checkout-email-group').classList.remove('hidden');
  document.getElementById('payment-method-selector').classList.remove('hidden');
  document.getElementById('paypal-panel').classList.remove('hidden');
  if (message) {
    setVerifyStatusEl(document.getElementById('checkout-verify-status'), message, 'is-error');
  }
}

function openCheckout(productId, price, tierName) {
  const ea = EAPRODUCTS.find(item => item.id === productId);
  if (!ea || !ea.live) return;

  stopCryptoPolling();
  isCreatingCryptoInvoice = false;
  isVerifyingPayPalOrder = false;
  const sessionId = ++checkoutSessionCounter;

  currentCheckoutState = {
    sessionId,
    productId,
    price,
    tierName,
    paymentId: null,
    buyerEmail: '',
    challengeToken: '',
    verifiedEmail: '',
    verifiedEmailToken: ''
  };

  document.getElementById('modal-product-title').innerText = `${ea.name} - ${tierName}`;
  document.getElementById('modal-product-price').innerText = `$${price} USD`;

  const emailInput = document.getElementById('checkout-email');
  const codeInput = document.getElementById('checkout-code-input');
  if (emailInput) emailInput.value = '';
  if (codeInput) codeInput.value = '';

  document.getElementById('checkout-code-panel')?.classList.add('hidden');
  document.getElementById('checkout-verify-status')?.classList.add('hidden');
  setCheckoutGateUnlocked(false);
  setCryptoError('');

  document.getElementById('checkout-email-group').classList.remove('hidden');
  document.getElementById('payment-method-selector').classList.remove('hidden');
  document.getElementById('loading-spinner').classList.add('hidden');
  document.getElementById('download-box').classList.add('hidden');
  document.getElementById('crypto-invoice-box').classList.add('hidden');
  const paypalContainer = document.getElementById('paypal-button-container');
  paypalContainer.innerHTML = '';

  switchPaymentMethod('paypal');
  document.getElementById('checkout-modal').classList.add('open');

  if (window.paypal && typeof paypal.Buttons === 'function') {
    paypal.Buttons({
      onClick: function(data, actions) {
        if (currentCheckoutState.sessionId !== sessionId || isVerifyingPayPalOrder) {
          return actions.reject();
        }
        const email = getValidatedBuyerEmail();
        if (!email) return actions.reject();
        return actions.resolve();
      },
      createOrder: function(data, actions) {
        return actions.order.create({
          purchase_units: [
            {
              amount: { value: String(price) },
              description: `${ea.name} - ${tierName}`
            }
          ]
        });
      },
      onApprove: function(data, actions) {
        if (currentCheckoutState.sessionId !== sessionId || isVerifyingPayPalOrder) return;
        const email = getValidatedBuyerEmail();
        if (!email) return;

        isVerifyingPayPalOrder = true;
        document.getElementById('paypal-panel').classList.add('hidden');
        document.getElementById('payment-method-selector').classList.add('hidden');
        document.getElementById('checkout-email-group').classList.add('hidden');
        document.getElementById('loading-status-text').innerText = 'Verifying PayPal order & sending license email...';
        document.getElementById('loading-spinner').classList.remove('hidden');

        return fetch(apiUrl('/api/verify-order'), {
          method: 'POST',
          mode: 'cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderID: data.orderID,
            productId: currentCheckoutState.productId,
            tierName: currentCheckoutState.tierName,
            buyerEmail: email,
            verifiedEmailToken: currentCheckoutState.verifiedEmailToken
          })
        })
        .then(res => parseJsonSafe(res))
        .then(resData => {
          if (currentCheckoutState.sessionId !== sessionId) return;
          isVerifyingPayPalOrder = false;
          if (resData.success) {
            finalizeSuccessfulOrder(resData);
          } else {
            restorePayPalFormAfterError(resData.message || 'Order verification failed.');
          }
        })
        .catch((err) => {
          if (currentCheckoutState.sessionId !== sessionId) return;
          isVerifyingPayPalOrder = false;
          restorePayPalFormAfterError(`Connection error (${err.message || 'payment verification failed'}).`);
        });
      },
      onError: function(err) {
        if (currentCheckoutState.sessionId !== sessionId) return;
        isVerifyingPayPalOrder = false;
        restorePayPalFormAfterError(`PayPal error: ${err?.message || 'Unable to process payment'}`);
      }
    }).render('#paypal-button-container');
  } else {
    paypalContainer.innerHTML = '<p class="payment-sub-hint">PayPal SDK unavailable. Please use Crypto or check your connection.</p>';
  }
}

async function startNowPaymentsCheckout() {
  if (isCreatingCryptoInvoice) return;
  const email = getValidatedBuyerEmail();
  if (!email) return;

  const sessionId = currentCheckoutState.sessionId;
  const payCurrency = document.getElementById('crypto-currency-select').value;
  const createBtn = document.getElementById('create-crypto-invoice-btn');

  setCryptoError('');
  isCreatingCryptoInvoice = true;
  createBtn.disabled = true;
  createBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating Address...';

  try {
    const res = await fetch(apiUrl('/api/nowpayments/create-payment'), {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: currentCheckoutState.productId,
        tierName: currentCheckoutState.tierName,
        payCurrency,
        buyerEmail: email,
        verifiedEmailToken: currentCheckoutState.verifiedEmailToken
      })
    });
    const data = await parseJsonSafe(res);
    if (currentCheckoutState.sessionId !== sessionId) return;

    if (!res.ok || !data.success) {
      setCryptoError(data.message || `Could not create crypto invoice (${res.status}).`);
      return;
    }

    currentCheckoutState.paymentId = data.paymentId;

    document.getElementById('crypto-pay-amount').innerText = `${data.payAmount} ${String(data.payCurrency || payCurrency).toUpperCase()}`;
    document.getElementById('crypto-pay-address').innerText = data.payAddress || 'See NOWPayments invoice link';
    document.getElementById('crypto-invoice-status').innerText = `Status: ${data.paymentStatus || 'waiting'}`;

    const linkEl = document.getElementById('crypto-invoice-link');
    if (data.invoiceUrl) {
      linkEl.href = data.invoiceUrl;
      linkEl.classList.remove('hidden');
    } else {
      linkEl.classList.add('hidden');
    }

    document.getElementById('crypto-invoice-box').classList.remove('hidden');
    startCryptoPolling();
  } catch (err) {
    if (currentCheckoutState.sessionId !== sessionId) return;
    setCryptoError(`Connection error (${err.message || 'failed to create crypto invoice'}).`);
  } finally {
    isCreatingCryptoInvoice = false;
    createBtn.disabled = false;
    createBtn.innerHTML = '<i class="fa-solid fa-coins"></i> Pay with Crypto';
  }
}

async function checkNowPaymentsStatus(options = {}) {
  const { silent = false } = options;
  if (!currentCheckoutState.paymentId || isPollingCryptoStatus) return;

  const sessionId = currentCheckoutState.sessionId;
  const statusEl = document.getElementById('crypto-invoice-status');

  isPollingCryptoStatus = true;
  if (!silent) {
    setCryptoError('');
    statusEl.innerText = 'Checking blockchain confirmation...';
  }

  try {
    const params = new URLSearchParams({
      productId: currentCheckoutState.productId || '',
      tierName: currentCheckoutState.tierName || ''
    });
    const res = await fetch(
      apiUrl(`/api/nowpayments/status/${encodeURIComponent(currentCheckoutState.paymentId)}?${params.toString()}`),
      {
        method: 'GET',
        mode: 'cors',
        headers: { 'Accept': 'application/json' }
      }
    );
    const data = await parseJsonSafe(res);
    if (currentCheckoutState.sessionId !== sessionId) return;

    if (!res.ok || !data.success) {
      if (!silent) {
        setCryptoError(data.message || `Status check failed (${res.status}).`);
      }
      return;
    }

    const downloadUrl = data.downloadUrl || (data.downloadToken ? apiUrl(`/api/download/${data.downloadToken}`) : '');

    if (data.paid && data.licenseKey) {
      stopCryptoPolling();
      finalizeSuccessfulOrder({ ...data, downloadUrl });
    } else {
      statusEl.innerText = `Status: ${data.paymentStatus || 'waiting'} — complete transfer to unlock download.`;
    }
  } catch (err) {
    if (currentCheckoutState.sessionId !== sessionId) return;
    if (!silent) {
      setCryptoError(`Connection error (${err.message || 'unable to check payment status'}).`);
    }
  } finally {
    isPollingCryptoStatus = false;
  }
}

function finalizeSuccessfulOrder(data) {
  stopCryptoPolling();
  isCreatingCryptoInvoice = false;
  isVerifyingPayPalOrder = false;

  const paidEmail = currentCheckoutState.verifiedEmail || currentCheckoutState.buyerEmail;
  const paidEa = EAPRODUCTS.find(item => item.id === currentCheckoutState.productId);

  document.getElementById('loading-spinner').classList.add('hidden');
  document.getElementById('checkout-email-group').classList.add('hidden');
  document.getElementById('payment-method-selector').classList.add('hidden');
  document.getElementById('paypal-panel').classList.add('hidden');
  document.getElementById('crypto-panel').classList.add('hidden');
  document.getElementById('download-box').classList.remove('hidden');

  document.getElementById('display-license-key').innerText = data.licenseKey;
  const dlBtn = document.getElementById('final-download-btn');
  dlBtn.href = data.downloadUrl || '#';
  dlBtn.setAttribute('download', '');

  triggerTrustpilotWebsiteInvitation({
    recipientEmail: paidEmail,
    referenceId: data.licenseKey,
    productName: paidEa ? `${paidEa.name} (${currentCheckoutState.tierName})` : currentCheckoutState.productId,
    tags: ['purchase', currentCheckoutState.productId]
  });

  showPurchasePulse(currentCheckoutState.price);
}

function closeCheckout() {
  stopCryptoPolling();
  isCreatingCryptoInvoice = false;
  isVerifyingPayPalOrder = false;
  checkoutSessionCounter += 1;
  document.getElementById('checkout-modal')?.classList.remove('open');
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigationDrawer();
  initHomeSpotlightRotator();
  initHomeLiveness();
  initReferralHomeLiveness();
  initReferralBrokers();
  initCopyTradeBrokers();
  initFooterEAList();
  renderProducts(EAPRODUCTS);
  updateActiveFilterBadge();
  initEaDetailPage();

  const filterToggleBtn = document.getElementById('filter-toggle-btn');
  if (filterToggleBtn) {
    filterToggleBtn.addEventListener('click', () => toggleFilterDrawer());
  }

  const checkoutEmailEl = document.getElementById('checkout-email');
  if (checkoutEmailEl) {
    checkoutEmailEl.addEventListener('input', onCheckoutEmailInput);
  }
});
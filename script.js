const API_BASE_URL = 'https://itbgtofruhenrtt6z2g2up34vq0ibksi.lambda-url.eu-north-1.on.aws';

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

const EAPRODUCTS = [
  {
    id: 'gold-buzz-pro',
    live: true,
    name: 'Glisten Bars',
    badge: 'Live · Best Seller',
    pair: 'XAUUSD',
    strategyType: 'Scalper',
    returnTimeframe: 'Daily',
    numericPrice: 199,
    priceMonthly: '29.00',
    priceOnce: '199.00',
    desc: 'High-frequency momentum scalper engineered specifically for XAUUSD (Gold). Low drawdown, smart trailing stop, and automated news filter to dodge high volatility spikes.',
    img: 'images/glisten-bars.jpg',
    myfxbookUrl: 'https://www.myfxbook.com/members/neatforexeas/glisten-bars-xauusd',
    gain: '+342.8%',
    pf: '2.45',
    dd: '8.2%',
    characteristics: [
      { text: 'Optimized strictly for XAUUSD (Gold) on M1 and M5 timeframes.', type: 'dos' },
      { text: 'Built-in automated news filter pauses trading before high-impact FOMC releases.', type: 'dos' },
      { text: 'Requires ECN broker with raw spreads under 20 points.', type: 'dos' },
      { text: 'Do not run on high-spread retail market maker accounts during rollovers.', type: 'dont' },
      { text: 'Do not manually override automated stop-loss thresholds during trades.', type: 'dont' }
    ]
  },
  {
    id: 'trend-master',
    live: false,
    name: 'Neat Forex Trend Master EA',
    badge: 'Coming Soon',
    pair: 'EURUSD',
    strategyType: 'Trend',
    returnTimeframe: 'Weekly',
    numericPrice: 149,
    priceMonthly: '19.00',
    priceOnce: '149.00',
    desc: 'Multi-currency trend follower designed for EURUSD and GBPUSD H4 timeframes with advanced multi-timeframe trend confirmation and dynamic lot-scaling.',
    img: 'images/trend-master.jpg',
    myfxbookUrl: 'https://www.myfxbook.com/',
    gain: '+215.4%',
    pf: '2.12',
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
    name: 'Neat Forex Nexus Grid EA',
    badge: 'Coming Soon',
    pair: 'Multi',
    strategyType: 'Averaging',
    returnTimeframe: 'Monthly',
    numericPrice: 249,
    priceMonthly: '39.00',
    priceOnce: '249.00',
    desc: 'Sophisticated grid averaging system with dynamic basket take-profit, intelligent drawdown mitigation controls, and institutional risk management algorithms.',
    img: 'images/nexus-grid.jpg',
    myfxbookUrl: 'https://www.myfxbook.com/',
    gain: '+410.2%',
    pf: '2.68',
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
    name: 'Neat Forex News Flash Sniper',
    badge: 'Coming Soon',
    pair: 'XAUUSD',
    strategyType: 'Hedging',
    returnTimeframe: 'Daily',
    numericPrice: 299,
    priceMonthly: '49.00',
    priceOnce: '299.00',
    desc: 'Automated pending order straddle strategy engineered to capture explosive volatility during NFP, CPI, and FOMC macroeconomic releases.',
    img: 'images/news-flash-sniper.jpg',
    myfxbookUrl: 'https://www.myfxbook.com/',
    gain: '+520.5%',
    pf: '2.90',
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
    name: 'Neat Forex Volatility Breakout',
    badge: 'Coming Soon',
    pair: 'EURUSD',
    strategyType: 'Breakout',
    returnTimeframe: 'Weekly',
    numericPrice: 179,
    priceMonthly: '24.00',
    priceOnce: '179.00',
    desc: 'Captures breakout momentum at the London and New York session opens with automated trailing stops, spread filters, and robust risk protection.',
    img: 'images/volatility-breakout.jpg',
    myfxbookUrl: 'https://www.myfxbook.com/',
    gain: '+289.1%',
    pf: '2.30',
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

// Arranged alphabetically (Exness excluded from Copy Trading)
const BROKER_PARTNERS = [
  {
    id: 'exness',
    name: 'Exness',
    logo: 'images/broker-exness.jpg',
    referralUrl: 'https://one.toexness.com/boarding/sign-up/a/10kxpmq2kh',
    referralCode: '10kxpmq2kh',
    supportsCopyTrade: false,
    copyNote: '',
    eaCopyLinks: {}
  },
  {
    id: 'fp-markets',
    name: 'FP Markets',
    logo: 'images/broker-fp-markets.jpg',
    referralUrl: 'https://www.fpmarkets.com/?pid=DUMMY_FP_MARKETS',
    referralCode: 'NEAT-FP-002',
    supportsCopyTrade: true,
    copyNote: 'Low-latency MT5 execution suited for automated copy allocations.',
    eaCopyLinks: {
      'gold-buzz-pro': { url: 'https://www.fpmarkets.com/?pid=DUMMY_FP_COPY_GLISTEN', code: 'FP-GLISTEN-01' },
      'trend-master': { url: 'https://www.fpmarkets.com/?pid=DUMMY_FP_COPY_TREND', code: 'FP-TREND-01' },
      'nexus-grid': { url: 'https://www.fpmarkets.com/?pid=DUMMY_FP_COPY_NEXUS', code: 'FP-NEXUS-01' },
      'news-flash-sniper': { url: 'https://www.fpmarkets.com/?pid=DUMMY_FP_COPY_SNIPER', code: 'FP-SNIPER-01' },
      'volatility-breakout': { url: 'https://www.fpmarkets.com/?pid=DUMMY_FP_COPY_BREAKOUT', code: 'FP-BREAKOUT-01' }
    }
  },
  {
    id: 'fusion-markets',
    name: 'Fusion Markets',
    logo: 'images/broker-fusion-markets.jpg',
    referralUrl: 'https://fusionmarkets.com/?ref=DUMMY_FUSION',
    referralCode: 'NEAT-FM-006',
    supportsCopyTrade: true,
    copyNote: 'Low-cost trading environment for following master strategies.',
    eaCopyLinks: {
      'gold-buzz-pro': { url: 'https://fusionmarkets.com/?ref=DUMMY_FM_COPY_GLISTEN', code: 'FM-GLISTEN-01' },
      'trend-master': { url: 'https://fusionmarkets.com/?ref=DUMMY_FM_COPY_TREND', code: 'FM-TREND-01' },
      'nexus-grid': { url: 'https://fusionmarkets.com/?ref=DUMMY_FM_COPY_NEXUS', code: 'FM-NEXUS-01' },
      'news-flash-sniper': { url: 'https://fusionmarkets.com/?ref=DUMMY_FM_COPY_SNIPER', code: 'FM-SNIPER-01' },
      'volatility-breakout': { url: 'https://fusionmarkets.com/?ref=DUMMY_FM_COPY_BREAKOUT', code: 'FM-BREAKOUT-01' }
    }
  },
  {
    id: 'hfm',
    name: 'HFM',
    logo: 'images/broker-hfm.jpg',
    referralUrl: 'https://www.hfm.com/?refid=DUMMY_HFM',
    referralCode: 'NEAT-HFM-004',
    supportsCopyTrade: true,
    copyNote: 'Flexible account types with built-in copy trading support.',
    eaCopyLinks: {
      'gold-buzz-pro': { url: 'https://www.hfm.com/?refid=DUMMY_HFM_COPY_GLISTEN', code: 'HFM-GLISTEN-01' },
      'trend-master': { url: 'https://www.hfm.com/?refid=DUMMY_HFM_COPY_TREND', code: 'HFM-TREND-01' },
      'nexus-grid': { url: 'https://www.hfm.com/?refid=DUMMY_HFM_COPY_NEXUS', code: 'HFM-NEXUS-01' },
      'news-flash-sniper': { url: 'https://www.hfm.com/?refid=DUMMY_HFM_COPY_SNIPER', code: 'HFM-SNIPER-01' },
      'volatility-breakout': { url: 'https://www.hfm.com/?refid=DUMMY_HFM_COPY_BREAKOUT', code: 'HFM-BREAKOUT-01' }
    }
  },
  {
    id: 'ic-markets',
    name: 'IC Markets',
    logo: 'images/broker-ic-markets.jpg',
    referralUrl: 'https://icmarkets.com/?camp=DUMMY_IC_MARKETS',
    referralCode: 'NEAT-IC-001',
    supportsCopyTrade: true,
    copyNote: 'Raw ECN spreads and fast execution for social/copy mirroring.',
    eaCopyLinks: {
      'gold-buzz-pro': { url: 'https://icmarkets.com/?camp=DUMMY_IC_COPY_GLISTEN', code: 'IC-GLISTEN-01' },
      'trend-master': { url: 'https://icmarkets.com/?camp=DUMMY_IC_COPY_TREND', code: 'IC-TREND-01' },
      'nexus-grid': { url: 'https://icmarkets.com/?camp=DUMMY_IC_COPY_NEXUS', code: 'IC-NEXUS-01' },
      'news-flash-sniper': { url: 'https://icmarkets.com/?camp=DUMMY_IC_COPY_SNIPER', code: 'IC-SNIPER-01' },
      'volatility-breakout': { url: 'https://icmarkets.com/?camp=DUMMY_IC_COPY_BREAKOUT', code: 'IC-BREAKOUT-01' }
    }
  },
  {
    id: 'tickmill',
    name: 'Tickmill',
    logo: 'images/broker-tickmill.jpg',
    referralUrl: 'https://tickmill.com/?utm_campaign=DUMMY_TICKMILL',
    referralCode: 'NEAT-TM-003',
    supportsCopyTrade: true,
    copyNote: 'Competitive commission structure and tight spreads on major pairs.',
    eaCopyLinks: {
      'gold-buzz-pro': { url: 'https://tickmill.com/?utm_campaign=DUMMY_TM_COPY_GLISTEN', code: 'TM-GLISTEN-01' },
      'trend-master': { url: 'https://tickmill.com/?utm_campaign=DUMMY_TM_COPY_TREND', code: 'TM-TREND-01' },
      'nexus-grid': { url: 'https://tickmill.com/?utm_campaign=DUMMY_TM_COPY_NEXUS', code: 'TM-NEXUS-01' },
      'news-flash-sniper': { url: 'https://tickmill.com/?utm_campaign=DUMMY_TM_COPY_SNIPER', code: 'TM-SNIPER-01' },
      'volatility-breakout': { url: 'https://tickmill.com/?utm_campaign=DUMMY_TM_COPY_BREAKOUT', code: 'TM-BREAKOUT-01' }
    }
  },
  {
    id: 'xm',
    name: 'XM',
    logo: 'images/broker-xm.jpg',
    referralUrl: 'https://www.xm.com/?refid=DUMMY_XM',
    referralCode: 'NEAT-XM-005',
    supportsCopyTrade: true,
    copyNote: 'Global accessibility and copy-trade functionality on supported entities.',
    eaCopyLinks: {
      'gold-buzz-pro': { url: 'https://www.xm.com/?refid=DUMMY_XM_COPY_GLISTEN', code: 'XM-GLISTEN-01' },
      'trend-master': { url: 'https://www.xm.com/?refid=DUMMY_XM_COPY_TREND', code: 'XM-TREND-01' },
      'nexus-grid': { url: 'https://www.xm.com/?refid=DUMMY_XM_COPY_NEXUS', code: 'XM-NEXUS-01' },
      'news-flash-sniper': { url: 'https://www.xm.com/?refid=DUMMY_XM_COPY_SNIPER', code: 'XM-SNIPER-01' },
      'volatility-breakout': { url: 'https://www.xm.com/?refid=DUMMY_XM_COPY_BREAKOUT', code: 'XM-BREAKOUT-01' }
    }
  }
];

function getSortedBrokersAlphabetically() {
  return [...BROKER_PARTNERS].sort((a, b) => a.name.localeCompare(b.name));
}

let currentSelectedId = null;
let currentCheckoutState = {
  productId: null,
  price: null,
  tierName: null,
  paymentId: null,
  buyerEmail: '',
  challengeToken: '',
  verifiedEmail: '',
  verifiedEmailToken: ''
};

const referralVerifyState = {}; // brokerId -> { challengeToken, verifiedEmail, verifiedEmailToken }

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

// Navigation wiring
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('backdrop');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
    backdrop.classList.add('active');
  });
}

if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
  });
}

if (backdrop) {
  backdrop.addEventListener('click', () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
    closeCheckout();
  });
}

function initHomeStageObserver() {
  const stages = document.querySelectorAll('#home-section [data-stage]');
  if (!stages.length) return;
  if (!('IntersectionObserver' in window)) {
    stages.forEach(st => st.classList.add('is-active-stage'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-active-stage');
        }
      });
    },
    { threshold: 0.25 }
  );
  stages.forEach(st => observer.observe(st));
}

function showSection(sectionId) {
  document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (sectionId === 'home-section') {
      const firstStage = document.querySelector('#home-section [data-stage]');
      if (firstStage) firstStage.classList.add('is-active-stage');
    }
  }
  document.querySelectorAll('.sidebar-link, .footer-nav-link').forEach(link => {
    if (link.getAttribute('data-target') === sectionId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('active');
}

document.querySelectorAll('.sidebar-link, .footer-nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.getAttribute('data-target');
    if (target) showSection(target);
  });
});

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

function initReferralBrokers() {
  const container = document.getElementById('referral-brokers-list');
  if (!container) return;

  const eaOptionsHtml = EAPRODUCTS.map(ea =>
    `<option value="${ea.id}" ${ea.live ? '' : 'disabled'}>${ea.name}${ea.live ? ` (${ea.pair})` : ' (Coming Soon)'}</option>`
  ).join('');

  const brokersSorted = getSortedBrokersAlphabetically();

  container.innerHTML = brokersSorted.map(broker => {
    if (!referralVerifyState[broker.id]) {
      referralVerifyState[broker.id] = { challengeToken: '', verifiedEmail: '', verifiedEmailToken: '' };
    }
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
            <div class="broker-detail-row">
              <span class="broker-field-label">Referral Link</span>
              <a href="${broker.referralUrl}" target="_blank" rel="noopener noreferrer" class="broker-clickable-link">${broker.referralUrl}</a>
            </div>
            <div class="broker-detail-row">
              <span class="broker-field-label">Referral Code</span>
              <div class="broker-code-inline">
                <code class="broker-code-val">${broker.referralCode}</code>
                <button type="button" class="btn demo broker-copy-btn" onclick="copyTextToClipboard('${broker.referralCode}', this)">
                  <i class="fa-regular fa-copy"></i> Copy
                </button>
              </div>
            </div>
          </div>
        </div>
        <form class="broker-claim-form" onsubmit="submitReferralAccountClaim(event, '${broker.id}')">
          <div class="broker-claim-header">
            <h4>Claim Lifetime Referral EA for ${broker.name}</h4>
            <span>1 Account Number = 1 Lifetime EA (Updates Included)</span>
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
  }).join('');
}

function setVerifyStatusEl(el, text, mode) {
  if (!el) return;
  el.className = `email-verify-status ${mode || ''}`;
  el.textContent = text;
  el.classList.remove('hidden');
}

function hideStatusEl(el) {
  if (!el) return;
  el.classList.add('hidden');
  el.textContent = '';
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
    } else {
      console.error('Referral send-code failed:', res.status, data);
      setVerifyStatusEl(statusEl, data.message || `Verification request failed (${res.status}).`, 'is-error');
    }
  } catch (err) {
    console.error('Referral send-code network error:', err);
    setVerifyStatusEl(statusEl, `Connection error (${err.message || 'request blocked or unreachable'}). Check connection or CORS.`, 'is-error');
  } finally {
    sendBtn.disabled = false;
    sendBtn.innerHTML = '<i class="fa-solid fa-envelope-circle-check"></i> Verify';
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
    console.error('Referral verify-code network error:', err);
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
  statusEl.textContent = 'Verifying referral account registration...';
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
      statusEl.className = 'broker-claim-status is-success';
      statusEl.innerHTML = `
        <span>${data.message || 'Referral verified! Your EA has been sent to your email.'}</span>
        ${data.downloadUrl ? `<a href="${data.downloadUrl}" target="_blank" rel="noopener" class="btn demo broker-inline-dl"><i class="fa-solid fa-download"></i> Download .ex5</a>` : ''}
      `;
    } else {
      statusEl.className = 'broker-claim-status is-error';
      statusEl.textContent = data.message || 'Unable to verify referral account.';
    }
  } catch (err) {
    console.error(err);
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
    const eaSubRowsHtml = EAPRODUCTS.map(ea => {
      const linkInfo = (broker.eaCopyLinks && broker.eaCopyLinks[ea.id]) || {
        url: `${broker.referralUrl}&ea=${ea.id}`,
        code: `${broker.id.toUpperCase()}-${ea.id.toUpperCase()}`
      };
      return `
        <div class="copy-ea-sub-row">
          <div class="copy-ea-sub-meta">
            <span class="copy-ea-sub-name">${ea.name}</span>
            <span class="copy-ea-sub-pair">${ea.pair} · ${ea.live ? 'Live' : 'Coming Soon'}</span>
          </div>
          <div class="copy-ea-sub-actions">
            <a href="${linkInfo.url}" target="_blank" rel="noopener noreferrer" class="broker-clickable-link copy-ea-sub-link">
              ${linkInfo.url}
            </a>
            <div class="broker-code-inline">
              <code class="broker-code-val">${linkInfo.code}</code>
              <button type="button" class="btn demo broker-copy-btn" onclick="copyTextToClipboard('${linkInfo.code}', this)">
                <i class="fa-regular fa-copy"></i> Copy
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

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
          </div>
        </div>
        <div class="copy-ea-subsection">
          <div class="copy-ea-subsection-header">
            <h4>Expert Advisor Copy Links</h4>
            <span>Select an EA link below to follow on ${broker.name}</span>
          </div>
          <div class="copy-ea-sub-list">
            ${eaSubRowsHtml}
          </div>
        </div>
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

function initHomeLiveness() {
  const stream = document.getElementById('ea-icon-stream');
  if (!stream) return;
  const repeatedIcons = [...EAPRODUCTS, ...EAPRODUCTS, ...EAPRODUCTS];
  stream.innerHTML = repeatedIcons.map(ea => {
    if (ea.live) {
      return `
        <button type="button" class="ea-drift-icon is-live is-clickable" onclick="openProductDetail('${ea.id}')" title="Open ${ea.name}">
          <img src="${ea.img}" alt="${ea.name}">
          <span>${ea.pair}</span>
        </button>
      `;
    }
    return `
      <button type="button" class="ea-drift-icon is-coming-soon is-clickable" onclick="showSection('products-section')" title="${ea.name} (Coming Soon)">
        <img src="${ea.img}" alt="${ea.name}">
        <span>${ea.pair}</span>
      </button>
    `;
  }).join('');
}

function initReferralHomeLiveness() {
  const stream = document.getElementById('broker-icon-stream');
  if (!stream) return;
  const brokersSorted = getSortedBrokersAlphabetically();
  const repeatedBrokers = [...brokersSorted, ...brokersSorted, ...brokersSorted];
  stream.innerHTML = repeatedBrokers.map(broker => `
    <span class="broker-drift-circle" aria-hidden="true">
      <img src="${broker.logo}" alt="" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';">
      <span class="broker-circle-fallback" style="display:none;">${broker.name.slice(0, 2).toUpperCase()}</span>
    </span>
  `).join('');
}

function initFooterEAList() {
  const listEl = document.getElementById('footer-ea-list');
  if (!listEl) return;
  listEl.innerHTML = EAPRODUCTS.map(ea => {
    if (ea.live) {
      return `
        <li>
          <a href="#product-detail-section" class="footer-ea-link" onclick="event.preventDefault(); openProductDetail('${ea.id}');">
            <span>${ea.name}</span>
            <span class="footer-ea-tag live-tag">Live</span>
          </a>
        </li>
      `;
    }
    return `
      <li>
        <a href="#products-section" class="footer-ea-link is-muted" onclick="event.preventDefault(); showSection('products-section');">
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
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #7E7869; padding: 3rem;">No Expert Advisors match your selected filter criteria.</p>`;
    return;
  }
  container.innerHTML = productsToRender.map(ea => {
    if (!ea.live) {
      return `
        <div class="ea-card coming-soon-card" onclick="showSection('products-section')">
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
    return `
      <div class="ea-card" onclick="openProductDetail('${ea.id}')">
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
            <span class="dynamic-action-pill">View Strategy <i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterProducts() {
  const nameQuery = document.getElementById('filter-name').value.toLowerCase();
  const strategyVal = document.getElementById('filter-strategy').value;
  const pairVal = document.getElementById('filter-pair').value;
  const budgetVal = document.getElementById('filter-budget').value;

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
  document.getElementById('filter-name').value = '';
  document.getElementById('filter-strategy').value = 'all';
  document.getElementById('filter-pair').value = 'all';
  document.getElementById('filter-budget').value = 'all';
  updateActiveFilterBadge();
  renderProducts(EAPRODUCTS);
}

function openProductDetail(eaId) {
  const ea = EAPRODUCTS.find(item => item.id === eaId);
  if (!ea || !ea.live) return;
  currentSelectedId = eaId;

  const badgeEl = document.getElementById('detail-badge');
  if (badgeEl) {
    badgeEl.className = 'ea-badge-pill detail-xau-tag';
    badgeEl.innerHTML = `<i class="fa-solid fa-coins"></i> ${ea.pair} · ${ea.badge}`;
  }
  document.getElementById('detail-img').src = ea.img;
  document.getElementById('detail-title').innerText = ea.name;
  document.getElementById('detail-desc').innerText = ea.desc;
  document.getElementById('metric-gain').innerText = ea.gain;
  document.getElementById('metric-pf').innerText = ea.pf;
  document.getElementById('metric-dd').innerText = ea.dd;

  const mfxLink = document.getElementById('myfxbook-link-card');
  const mfxSub = document.getElementById('myfxbook-verify-sub');
  if (mfxLink) {
    mfxLink.href = ea.myfxbookUrl || 'https://www.myfxbook.com/';
  }
  if (mfxSub) {
    mfxSub.textContent = `Audited ${ea.pair} statement for ${ea.name}`;
  }

  const charContainer = document.getElementById('characteristics-container');
  charContainer.innerHTML = ea.characteristics.map(c => `
    <div class="floating-rule-card ${c.type}">
      <i class="fa-solid ${c.type === 'dos' ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i>
      <span>${c.text}</span>
    </div>
  `).join('');

  const pricingStack = document.getElementById('pricing-options-stack');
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
        <span class="tier-title-label">Monthly (5 Devices)</span>
        <span class="tier-price-val">$${ea.priceMonthly} / mo</span>
      </div>
      <div class="tier-btn-right">
        <button class="btn buy" onclick="openCheckout('${ea.id}', '${ea.priceMonthly}', 'Monthly Subscription')"><i class="fa-solid fa-shield-halved"></i> Subscribe</button>
      </div>
    </div>
    <div class="price-tier-row">
      <div class="tier-info-left">
        <span class="tier-title-label">Lifetime Access</span>
        <span class="tier-price-val">$${ea.priceOnce}</span>
      </div>
      <div class="tier-btn-right">
        <button class="btn buy" onclick="openCheckout('${ea.id}', '${ea.priceOnce}', 'Lifetime License')"><i class="fa-solid fa-shield-halved"></i> Buy Now</button>
      </div>
    </div>
  `;

  showSection('product-detail-section');
}

function setCheckoutGateUnlocked(unlocked) {
  const gate = document.getElementById('checkout-payment-gate');
  if (!gate) return;
  gate.classList.toggle('is-unlocked', Boolean(unlocked));
}

function onCheckoutEmailInput() {
  const emailVal = (document.getElementById('checkout-email')?.value || '').trim().toLowerCase();
  if (currentCheckoutState.verifiedEmail && currentCheckoutState.verifiedEmail !== emailVal) {
    currentCheckoutState.challengeToken = '';
    currentCheckoutState.verifiedEmail = '';
    currentCheckoutState.verifiedEmailToken = '';
    currentCheckoutState.buyerEmail = '';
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
    } else {
      console.error('Checkout send-code failed:', res.status, data);
      setVerifyStatusEl(statusEl, data.message || `Verification request failed (${res.status}).`, 'is-error');
    }
  } catch (err) {
    console.error('Checkout send-code network error:', err);
    setVerifyStatusEl(statusEl, `Connection error (${err.message || 'request blocked or unreachable'}).`, 'is-error');
  } finally {
    sendBtn.disabled = false;
    sendBtn.innerHTML = '<i class="fa-solid fa-envelope-circle-check"></i> Verify';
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
    console.error('Checkout verify-code network error:', err);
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

  if (method === 'crypto') {
    tabPaypal.classList.remove('active');
    tabCrypto.classList.add('active');
    paypalPanel.classList.add('hidden');
    cryptoPanel.classList.remove('hidden');
    hideStatusEl(document.getElementById('crypto-status-message'));
  } else {
    tabCrypto.classList.remove('active');
    tabPaypal.classList.add('active');
    cryptoPanel.classList.add('hidden');
    paypalPanel.classList.remove('hidden');
  }
}

function openCheckout(productId, price, tierName) {
  const ea = EAPRODUCTS.find(item => item.id === productId);
  if (!ea || !ea.live) return;

  currentCheckoutState = {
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
  hideStatusEl(document.getElementById('crypto-status-message'));
  setCheckoutGateUnlocked(false);

  document.getElementById('checkout-email-group').classList.remove('hidden');
  document.getElementById('payment-method-selector').classList.remove('hidden');
  document.getElementById('loading-spinner').classList.add('hidden');
  document.getElementById('download-box').classList.add('hidden');
  document.getElementById('crypto-invoice-box').classList.add('hidden');
  document.getElementById('paypal-button-container').innerHTML = '';

  switchPaymentMethod('paypal');
  document.getElementById('checkout-modal').classList.add('open');

  if (window.paypal) {
    paypal.Buttons({
      onClick: function(data, actions) {
        const email = getValidatedBuyerEmail();
        if (!email) return actions.reject();
        return actions.resolve();
      },
      createOrder: function(data, actions) {
        return actions.order.create({
          purchase_units: [{ amount: { value: price }, description: `${ea.name} (${tierName})` }]
        });
      },
      onApprove: function(data) {
        const buyerEmail = currentCheckoutState.buyerEmail || '';
        const verifiedEmailToken = currentCheckoutState.verifiedEmailToken || '';
        document.getElementById('checkout-email-group').classList.add('hidden');
        document.getElementById('payment-method-selector').classList.add('hidden');
        document.getElementById('paypal-panel').classList.add('hidden');
        document.getElementById('loading-status-text').innerText = 'Verifying PayPal payment, generating license & sending email...';
        document.getElementById('loading-spinner').classList.remove('hidden');

        return postJsonApi('/api/verify-order', {
          orderID: data.orderID,
          productId,
          tierName,
          buyerEmail,
          verifiedEmailToken
        })
        .then(({ data: result }) => {
          document.getElementById('loading-spinner').classList.add('hidden');
          if (result.success) {
            showPurchasePulse(price);
            document.getElementById('display-license-key').innerText = result.licenseKey;
            document.getElementById('final-download-btn').href = apiUrl(`/api/download/${result.downloadToken}`);
            document.getElementById('download-box').classList.remove('hidden');
          } else {
            document.getElementById('checkout-email-group').classList.remove('hidden');
            document.getElementById('payment-method-selector').classList.remove('hidden');
            document.getElementById('paypal-panel').classList.remove('hidden');
            setVerifyStatusEl(
              document.getElementById('checkout-verify-status'),
              'Payment verification failed: ' + (result.message || 'Unable to verify order.'),
              'is-error'
            );
          }
        })
        .catch(err => {
          console.error(err);
          document.getElementById('loading-spinner').classList.add('hidden');
          document.getElementById('checkout-email-group').classList.remove('hidden');
          document.getElementById('payment-method-selector').classList.remove('hidden');
          document.getElementById('paypal-panel').classList.remove('hidden');
          setVerifyStatusEl(
            document.getElementById('checkout-verify-status'),
            `Connection error (${err.message || 'an error occurred while verifying the order'}).`,
            'is-error'
          );
        });
      }
    }).render('#paypal-button-container');
  } else {
    document.getElementById('paypal-button-container').innerHTML = '<p style="color: #b85224;">PayPal SDK failed to load.</p>';
  }
}

async function startNowPaymentsCheckout() {
  const buyerEmail = getValidatedBuyerEmail();
  if (!buyerEmail) return;

  const { productId, price, tierName, verifiedEmailToken } = currentCheckoutState;
  const payCurrency = document.getElementById('crypto-currency-select')?.value || 'usdtbsc';
  const btn = document.getElementById('create-crypto-invoice-btn');
  const statusMsgEl = document.getElementById('crypto-status-message');
  const invoiceBoxEl = document.getElementById('crypto-invoice-box');

  if (!btn) return;

  currentCheckoutState.paymentId = null;
  invoiceBoxEl?.classList.add('hidden');
  setVerifyStatusEl(statusMsgEl, 'Generating NOWPayments invoice and deposit address...', 'is-info');

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating Crypto Address...';

  try {
    const { res, data } = await postJsonApi('/api/nowpayments/create-payment', {
      productId,
      price,
      tierName,
      payCurrency,
      buyerEmail,
      verifiedEmailToken
    });

    if (!res.ok || !data || !data.success) {
      const msg = (data && data.message) || `Could not create NOWPayments invoice (HTTP ${res.status}).`;
      console.error('NOWPayments create-payment failed:', res.status, data);
      setVerifyStatusEl(statusMsgEl, msg, 'is-error');
      return;
    }

    const paymentId = data.paymentId || data.payment_id || data.id || '';
    const payAmount = data.payAmount ?? data.pay_amount ?? '';
    const payAddress = data.payAddress ?? data.pay_address ?? '';
    const resolvedCurrency = String(data.payCurrency || data.pay_currency || payCurrency).toUpperCase();
    const paymentStatus = String(data.paymentStatus || data.payment_status || 'waiting').toUpperCase();
    const invoiceUrl = data.invoiceUrl || data.invoice_url || '';

    if (!paymentId && !payAddress && !invoiceUrl) {
      console.error('NOWPayments response missing payment details:', data);
      setVerifyStatusEl(statusMsgEl, 'Invoice response was missing payment details. Please try again or contact support.', 'is-error');
      return;
    }

    currentCheckoutState.paymentId = paymentId;
    document.getElementById('crypto-pay-amount').textContent = `${payAmount} ${resolvedCurrency}`.trim();
    document.getElementById('crypto-pay-address').textContent = payAddress || 'See NOWPayments invoice link below';
    document.getElementById('crypto-invoice-status').textContent = `Status: ${paymentStatus}`;

    const linkEl = document.getElementById('crypto-invoice-link');
    if (linkEl) {
      if (invoiceUrl) {
        linkEl.href = invoiceUrl;
        linkEl.classList.remove('hidden');
      } else {
        linkEl.href = '#';
        linkEl.classList.add('hidden');
      }
    }

    hideStatusEl(statusMsgEl);
    invoiceBoxEl?.classList.remove('hidden');
  } catch (err) {
    console.error('NOWPayments create-payment error:', err);
    setVerifyStatusEl(
      statusMsgEl,
      `Connection error (${err.message || 'failed to reach crypto payment service'}).`,
      'is-error'
    );
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-coins"></i> Pay with Crypto';
  }
}

async function checkNowPaymentsStatus() {
  const { paymentId, productId, price, tierName, buyerEmail, verifiedEmailToken } = currentCheckoutState;
  const statusEl = document.getElementById('crypto-invoice-status');
  const statusMsgEl = document.getElementById('crypto-status-message');

  if (!paymentId) {
    setVerifyStatusEl(statusMsgEl, 'No active payment ID found. Click "Pay with Crypto" to generate an invoice first.', 'is-error');
    return;
  }

  hideStatusEl(statusMsgEl);
  if (statusEl) statusEl.textContent = 'Checking blockchain confirmation...';

  try {
    const params = new URLSearchParams({
      productId: productId || '',
      price: price || '',
      tierName: tierName || 'License',
      buyerEmail: buyerEmail || '',
      verifiedEmailToken: verifiedEmailToken || ''
    });
    const res = await fetch(apiUrl(`/api/nowpayments/status/${encodeURIComponent(paymentId)}?${params.toString()}`), {
      mode: 'cors',
      headers: { 'Accept': 'application/json' }
    });
    const data = await parseJsonSafe(res);

    if (res.ok && data.success && data.paid) {
      showPurchasePulse(price);
      document.getElementById('checkout-email-group').classList.add('hidden');
      document.getElementById('payment-method-selector').classList.add('hidden');
      document.getElementById('crypto-panel').classList.add('hidden');
      document.getElementById('display-license-key').innerText = data.licenseKey;
      document.getElementById('final-download-btn').href = apiUrl(`/api/download/${data.downloadToken}`);
      document.getElementById('download-box').classList.remove('hidden');
    } else if (!res.ok || (data && data.success === false)) {
      const errMsg = (data && data.message) || `Status check failed (HTTP ${res.status}).`;
      if (statusEl) statusEl.textContent = errMsg;
    } else {
      if (statusEl) {
        statusEl.textContent = `Status: ${String(data.paymentStatus || data.payment_status || 'waiting').toUpperCase()} — Not confirmed yet.`;
      }
    }
  } catch (err) {
    console.error('NOWPayments status error:', err);
    if (statusEl) {
      statusEl.textContent = `Unable to check payment status right now: ${err.message || err}`;
    }
  }
}

function triggerLiveChat() {
  if (window.Tawk_API && typeof window.Tawk_API.maximize === 'function') {
    window.Tawk_API.showWidget?.();
    window.Tawk_API.maximize();
    return;
  }
  if (window.$crisp) {
    window.$crisp.push(['do', 'chat:open']);
    return;
  }
  window.open('https://tawk.to/chat/6b041ff876f9fb3cabb039f6/1k841pq1j?layout=modern', '_blank', 'noopener,noreferrer');
}

function closeCheckout() {
  document.getElementById('checkout-modal')?.classList.remove('open');
  if (!sidebar?.classList.contains('open')) {
    backdrop?.classList.remove('active');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts(EAPRODUCTS);
  initHomeLiveness();
  initReferralHomeLiveness();
  initHomeStageObserver();
  initReferralBrokers();
  initCopyTradeBrokers();
  initFooterEAList();

  const filterToggleBtn = document.getElementById('filter-toggle-btn');
  if (filterToggleBtn) {
    filterToggleBtn.addEventListener('click', () => toggleFilterDrawer());
  }

  const checkoutEmailInput = document.getElementById('checkout-email');
  if (checkoutEmailInput) {
    checkoutEmailInput.addEventListener('input', onCheckoutEmailInput);
  }

  updateActiveFilterBadge();
});

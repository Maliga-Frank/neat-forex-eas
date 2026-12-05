:root {
  --brand-primary: #4D6B57;
  --brand-primary-deep: #3c5344;
  --brand-primary-tint: #edf0ee;
  --brand-secondary: #0F2C4B;
  --font-display: 'Instrument Serif', Georgia, serif;
  --font-body: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

  --surface-paper: #FAF8F2;
  --surface-alt: #F6F3EB;
  --surface-card: #FFFFFF;
  --surface-dark: #121714;
  --surface-dark-elevated: #1b221e;

  --ink-primary: #141A17;
  --ink-soft: #44443c;
  --ink-muted: #7E7869;
  --ink-on-dark: #f0efed;
  --ink-on-dark-muted: #c5c2bc;

  --border-line: #DED8C8;
  --border-dark: rgba(255, 255, 255, 0.12);

  --radius-editorial: 2px;

  /* XAUUSD / pair tag sky-blue palette */
  --xau-tag-light-bg: #e0f2fe;
  --xau-tag-light-text: #0369a1;
  --xau-tag-light-border: #bae6fd;

  --xau-tag-dark-bg: rgba(56, 189, 248, 0.14);
  --xau-tag-dark-text: #7dd3fc;
  --xau-tag-dark-border: rgba(125, 211, 252, 0.38);

  --scrollbar-thumb: rgba(20, 26, 23, 0.22);
}

html {
  scroll-behavior: smooth;
}

* {
  scrollbar-width: thin;
  scrollbar-color: var(--scrollbar-thumb) transparent;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  max-width: 100%;
  overflow-x: clip;
}

body {
  font-family: var(--font-body);
  background: var(--surface-paper);
  color: var(--ink-primary);
  line-height: 1.65;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

code, pre, .license-box-code code, .crypto-address-box code, .row-index-mono, .broker-code-val, .broker-field-label {
  font-family: var(--font-mono);
}

/* Navbar (Logo left, Menu dashes right) */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(250, 248, 242, 0.94);
  padding: 1.05rem 2rem;
  border-bottom: 1px solid var(--border-line);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.nav-left, .nav-right {
  display: flex;
  align-items: center;
}

.logo {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 400;
  letter-spacing: -0.01em;
  color: var(--ink-primary);
  cursor: pointer;
  line-height: 1.1;
}

.menu-btn {
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  color: var(--ink-primary);
  width: 42px;
  height: 42px;
  border-radius: var(--radius-editorial);
  font-size: 1.15rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.menu-btn:hover {
  background: var(--brand-primary-tint);
  border-color: var(--brand-primary);
}

/* Sidebar Drawer */
.sidebar {
  position: fixed;
  top: 0;
  right: -310px;
  width: 310px;
  height: 100%;
  background: var(--surface-paper);
  box-shadow: -12px 0 32px rgba(20, 26, 23, 0.14);
  transition: right 0.28s ease;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem;
  border-left: 1px solid var(--border-line);
}

.sidebar.open {
  right: 0;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border-line);
  padding-bottom: 0.9rem;
}

.sidebar-header h3 {
  font-family: var(--font-display);
  color: var(--ink-primary);
  font-size: 1.45rem;
  font-weight: 400;
}

.close-btn {
  background: none;
  border: none;
  color: var(--ink-muted);
  font-size: 1.75rem;
  cursor: pointer;
  line-height: 1;
}

.sidebar-links {
  list-style: none;
  margin-top: 1rem;
  flex-grow: 1;
}

.sidebar-links li {
  margin-bottom: 0.35rem;
}

.sidebar-link {
  color: var(--ink-soft);
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
  border-radius: var(--radius-editorial);
  transition: background 0.2s ease, color 0.2s ease;
}

.sidebar-link:hover, .sidebar-link.active {
  background: var(--brand-primary-tint);
  color: var(--brand-primary);
}

.sidebar-support-note {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-line);
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.sidebar-support-note a {
  color: var(--brand-secondary);
  text-decoration: none;
  word-break: break-word;
}

/* Backdrop */
.backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(20, 26, 23, 0.45);
  display: none;
  z-index: 900;
}

.backdrop.active {
  display: block;
}

/* Drifting EA Icon Strip with Edge Fade */
.ea-liveness-strip {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--surface-card);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 0.55rem 0.9rem;
  margin-top: 0;
  margin-bottom: 1.5rem;
  overflow: hidden;
  min-width: 0;
}

.ea-liveness-viewport {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
}

.ea-icon-stream {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: max-content;
  animation: driftIcons 28s linear infinite;
}

.ea-icon-stream:hover {
  animation-play-state: paused;
}

@keyframes driftIcons {
  0% { transform: translateX(0); }
  100% { transform: translateX(-33.333%); }
}

.ea-drift-icon {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 0.25rem 0.65rem 0.25rem 0.25rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--ink-primary);
}

.ea-drift-icon.is-clickable {
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.ea-drift-icon.is-clickable:hover {
  border-color: var(--brand-primary);
  background: var(--brand-primary-tint);
}

.ea-drift-icon img {
  width: 22px;
  height: 22px;
  border-radius: var(--radius-editorial);
  object-fit: cover;
}

.ea-drift-icon.is-coming-soon img {
  filter: grayscale(100%) contrast(1.12);
  opacity: 0.75;
}

/* Home Referral Plan Circular Broker Liveness Strip (Centered, Non-Clickable, Image-Only) */
.broker-liveness-center-wrap {
  margin-top: 1.65rem;
  display: flex;
  justify-content: center;
  width: 100%;
}

.broker-liveness-viewport {
  position: relative;
  width: 100%;
  max-width: 560px;
  overflow: hidden;
  padding: 0.45rem 0;
  pointer-events: none;
  user-select: none;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%);
}

.broker-icon-stream {
  display: flex;
  align-items: center;
  gap: 1.05rem;
  width: max-content;
  animation: driftBrokers 26s linear infinite;
}

@keyframes driftBrokers {
  0% { transform: translateX(0); }
  100% { transform: translateX(-33.333%); }
}

.broker-drift-circle {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-card);
  border: 2px solid var(--border-line);
  box-shadow: 0 8px 20px rgba(20, 26, 23, 0.1);
}

.broker-drift-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.broker-circle-fallback {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ink-primary);
}

/* Purchase Pulse Toast */
.purchase-pulse-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1500;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  background: var(--surface-dark);
  border: 1px solid var(--border-dark);
  color: var(--ink-on-dark);
  padding: 0.75rem 1.1rem;
  border-radius: var(--radius-editorial);
  box-shadow: 0 12px 28px rgba(20, 26, 23, 0.22);
  font-size: 0.85rem;
  font-weight: 500;
  opacity: 0;
  transform: translateY(12px);
  pointer-events: none;
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.purchase-pulse-toast.visible {
  opacity: 1;
  transform: translateY(0);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
}

/* Main Container & Section Cadence */
.main-container {
  width: 100%;
  margin: 0 auto;
  padding: 0;
  flex: 1;
  min-width: 0;
}

.content-section {
  display: none;
  min-width: 0;
  width: 100%;
  padding: 3.5rem 1.5rem 4.5rem 1.5rem;
  border-bottom: 1px solid var(--border-line);
}

.content-section.active {
  display: block;
  animation: fadeIn 0.25s ease-in-out;
}

.content-section > * {
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

/* Editorial Section Surfaces */
.section-home {
  padding: 0;
  border-bottom: none;
}

.section-home > * {
  max-width: none;
}

.section-referrals, .section-knowledge, .section-support {
  background: var(--surface-paper);
  color: var(--ink-primary);
}

.section-products, .section-copy-trading {
  background: var(--surface-alt);
  color: var(--ink-primary);
}

/* EA Detail View: matched to the XAUUSD sky-blue tag palette */
.section-detail {
  background: var(--surface-dark);
  color: var(--xau-tag-dark-text);
  border-bottom-color: var(--border-dark);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Full-Page Spacious Floating Home Chapters with Distinct Shades */
.home-fullpage-stack {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.home-stage-band {
  min-height: 88vh;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 5.5rem 2rem;
  position: relative;
  overflow: hidden;
  transition: background-color 0.55s ease;
}

.band-shade-overview {
  background: radial-gradient(circle at 82% 24%, rgba(77, 107, 87, 0.11), transparent 48%), #FAF8F2;
}

.band-shade-ea {
  background: radial-gradient(circle at 18% 72%, rgba(3, 105, 161, 0.08), transparent 50%), #EFECE2;
}

.band-shade-referrals {
  background: radial-gradient(circle at 84% 68%, rgba(77, 107, 87, 0.12), transparent 50%), #E8ECE6;
}

.band-shade-copy {
  background: radial-gradient(circle at 16% 28%, rgba(15, 44, 75, 0.09), transparent 50%), #E6ECF2;
}

.band-shade-knowledge {
  background: radial-gradient(circle at 80% 30%, rgba(126, 120, 105, 0.12), transparent 50%), #F3EFE6;
}

.home-stage-inner {
  max-width: 980px;
  width: 100%;
  margin: 0 auto;
  opacity: 0.45;
  transform: translateY(36px) scale(0.985);
  transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.home-stage-band.is-active-stage .home-stage-inner {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.home-stage-inner h1 {
  font-family: var(--font-display);
  font-size: clamp(2.75rem, 6.2vw, 4.4rem);
  font-weight: 400;
  color: var(--ink-primary);
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
  line-height: 1.04;
}

.home-stage-inner h2 {
  font-family: var(--font-display);
  font-size: clamp(2.35rem, 5.2vw, 3.75rem);
  font-weight: 400;
  color: var(--ink-primary);
  margin-bottom: 0.9rem;
  letter-spacing: -0.015em;
  line-height: 1.06;
}

.home-stage-inner .subtitle,
.home-stage-inner .home-block-copy {
  color: var(--ink-soft);
  font-size: clamp(1.02rem, 1.45vw, 1.18rem);
  max-width: 780px;
  line-height: 1.75;
}

.home-service-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
  max-width: 660px;
}

.home-service-card {
  background: var(--surface-card);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.home-service-card img {
  width: 100%;
  height: 112px;
  object-fit: cover;
  display: block;
}

.home-service-card figcaption {
  padding: 0.45rem 0.65rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--ink-primary);
  font-weight: 500;
}

.home-block-actions {
  margin-top: 1.75rem;
}

.home-toggle-btn {
  padding: 0.72rem 1.3rem;
  font-size: 0.88rem;
  box-shadow: 0 14px 30px -12px rgba(20, 26, 23, 0.32);
}

/* Hero Section */
.hero {
  text-align: left;
  margin-bottom: 2.25rem;
  max-width: 860px;
  min-width: 0;
}

.editorial-kicker {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--brand-primary);
  margin-bottom: 0.6rem;
}

.hero h1 {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  font-weight: 400;
  color: var(--ink-primary);
  margin-bottom: 0.65rem;
  letter-spacing: -0.015em;
  line-height: 1.08;
  overflow-wrap: anywhere;
}

.subtitle {
  color: var(--ink-soft);
  font-size: 1.02rem;
  max-width: 780px;
  font-weight: 400;
  overflow-wrap: anywhere;
}

/* Back Buttons */
.back-btn {
  background: var(--xau-tag-dark-bg);
  color: var(--xau-tag-dark-text);
  border: 1px solid var(--xau-tag-dark-border);
  padding: 0.58rem 1rem;
  border-radius: var(--radius-editorial);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 1.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.back-btn:hover {
  background: rgba(56, 189, 248, 0.22);
}

.back-btn.light-back-btn {
  background: var(--surface-card);
  color: var(--ink-primary);
  border: 1px solid var(--border-line);
}

.back-btn.light-back-btn:hover {
  background: var(--brand-primary-tint);
  border-color: var(--brand-primary);
  color: var(--brand-primary-deep);
}

.detail-nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

/* Broker Rows for Referrals Plan & Copy Trading */
.broker-rows-stack {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.broker-row-card {
  background: var(--surface-card);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-width: 0;
}

.broker-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.75rem;
  flex-wrap: wrap;
}

.broker-logo-col {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 150px;
  flex: 0 0 175px;
}

/* Fitted square broker image box matching square broker marks */
.broker-logo-frame {
  width: 76px;
  height: 76px;
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.broker-logo-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.broker-logo-fallback {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.broker-title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--ink-primary);
  line-height: 1.15;
}

.broker-links-col {
  flex: 1;
  min-width: 260px;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.broker-copy-note {
  font-size: 0.88rem;
  color: var(--ink-soft);
}

.broker-detail-row {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.broker-field-label {
  font-size: 0.68rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
}

.broker-clickable-link {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--brand-secondary);
  text-decoration: underline;
  word-break: break-all;
}

.broker-clickable-link:hover {
  color: var(--brand-primary-deep);
}

.broker-code-inline {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.broker-code-val {
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  padding: 0.35rem 0.65rem;
  border-radius: var(--radius-editorial);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.broker-copy-btn {
  padding: 0.36rem 0.7rem;
  font-size: 0.78rem;
}

/* Per-EA Copy Trading Subsection inside each broker card */
.copy-ea-subsection {
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.copy-ea-subsection-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.copy-ea-subsection-header h4 {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.copy-ea-subsection-header span {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-muted);
}

.copy-ea-sub-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.copy-ea-sub-row {
  background: var(--surface-card);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 0.75rem 0.9rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.copy-ea-sub-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 180px;
}

.copy-ea-sub-name {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.copy-ea-sub-pair {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--ink-muted);
}

.copy-ea-sub-actions {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
  flex: 1;
  justify-content: flex-end;
}

.broker-claim-form {
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.broker-claim-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.broker-claim-header h4 {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.broker-claim-header span {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--brand-primary-deep);
}

.broker-claim-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 0.85rem;
  align-items: end;
}

.broker-claim-grid input, .broker-claim-grid select {
  width: 100%;
  background: var(--surface-card);
  border: 1px solid var(--border-line);
  color: var(--ink-primary);
  padding: 0.58rem 0.75rem;
  border-radius: var(--radius-editorial);
  font-size: 0.88rem;
  outline: none;
}

.broker-claim-grid input:focus, .broker-claim-grid select:focus {
  border-color: var(--brand-primary);
}

.broker-claim-submit-wrap {
  display: flex;
}

.broker-submit-btn {
  width: 100%;
  padding: 0.62rem 0.9rem;
  font-size: 0.85rem;
}

.broker-submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Email Verification Controls (Checkout + Referral) */
.email-verify-row {
  display: flex;
  gap: 0.45rem;
  width: 100%;
  align-items: stretch;
}

.email-verify-row input {
  flex: 1;
  min-width: 0;
}

.verify-action-btn {
  flex-shrink: 0;
  padding: 0.52rem 0.75rem;
  font-size: 0.8rem;
}

.code-verify-panel {
  margin-top: 0.5rem;
  padding: 0.7rem 0.8rem;
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  width: 100%;
  text-align: left;
}

.code-verify-panel label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--ink-muted);
  text-transform: uppercase;
}

.email-verify-status {
  margin-top: 0.45rem;
  font-size: 0.78rem;
  padding: 0.45rem 0.65rem;
  border-radius: var(--radius-editorial);
  width: 100%;
  text-align: left;
}

.email-verify-status.is-info {
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  color: var(--ink-soft);
}

.email-verify-status.is-verified {
  background: var(--brand-primary-tint);
  border: 1px solid rgba(77, 107, 87, 0.35);
  color: var(--brand-primary-deep);
  font-weight: 600;
}

.email-verify-status.is-error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
}

.payment-gate-locked {
  opacity: 0.45;
  pointer-events: none;
  user-select: none;
  transition: opacity 0.2s ease;
}

.payment-gate-locked.is-unlocked {
  opacity: 1;
  pointer-events: auto;
  user-select: auto;
}

.broker-claim-status {
  font-size: 0.84rem;
  padding: 0.7rem 0.85rem;
  border-radius: var(--radius-editorial);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.broker-claim-status.is-pending {
  background: var(--surface-card);
  border: 1px solid var(--border-line);
  color: var(--ink-soft);
}

.broker-claim-status.is-success {
  background: var(--brand-primary-tint);
  border: 1px solid rgba(77, 107, 87, 0.35);
  color: var(--brand-primary-deep);
}

.broker-claim-status.is-error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
}

.broker-inline-dl {
  padding: 0.38rem 0.7rem;
  font-size: 0.78rem;
}

/* Collapsible Filter Toolbar & Drawer */
.filter-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.filter-toggle-btn {
  background: var(--surface-card);
  color: var(--ink-primary);
  border: 1px solid var(--border-line);
  padding: 0.6rem 1rem;
  border-radius: var(--radius-editorial);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.filter-toggle-btn:hover {
  border-color: var(--brand-primary);
  background: var(--brand-primary-tint);
}

.filter-count-pill {
  background: var(--brand-primary);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.08rem 0.45rem;
  border-radius: var(--radius-editorial);
}

.filter-chevron {
  font-size: 0.75rem;
  color: var(--ink-muted);
  transition: transform 0.2s ease;
}

.filter-chevron.rotated {
  transform: rotate(180deg);
}

.inline-reset-btn {
  width: auto;
  padding: 0.58rem 0.95rem;
}

.filter-drawer {
  display: none;
  margin-bottom: 1.5rem;
}

.filter-drawer.open {
  display: block;
  animation: fadeIn 0.2s ease-out;
}

/* Filter Bar Styling */
.filter-bar {
  background: var(--surface-card);
  padding: 1.25rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-line);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 1.15rem;
  align-items: end;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.filter-group label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--ink-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.filter-group select, .filter-group input {
  background: var(--surface-paper);
  border: 1px solid var(--border-line);
  color: var(--ink-primary);
  padding: 0.58rem 0.75rem;
  border-radius: var(--radius-editorial);
  font-size: 0.88rem;
  outline: none;
  transition: border-color 0.2s ease;
  width: 100%;
}

.filter-group select:focus, .filter-group input:focus {
  border-color: var(--brand-primary);
}

.reset-filter-btn {
  background: var(--surface-card);
  color: var(--ink-soft);
  border: 1px solid var(--border-line);
  padding: 0.58rem 0.85rem;
  border-radius: var(--radius-editorial);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.reset-filter-btn:hover {
  background: var(--brand-primary);
  border-color: var(--brand-primary);
  color: #ffffff;
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 56px;
  align-items: stretch;
}

.ea-card {
  background: var(--surface-card);
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-line);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, border-color 0.2s ease;
  cursor: pointer;
  position: relative;
  min-width: 0;
}

.ea-card:hover {
  transform: translateY(-3px);
  border-color: var(--brand-primary);
}

/* Black & White TV Styling for Coming Soon EAs */
.ea-card.coming-soon-card {
  cursor: pointer;
  filter: grayscale(100%) contrast(1.12);
  opacity: 0.85;
}

.ea-card.coming-soon-card:hover {
  transform: none;
  border-color: var(--border-line);
}

.ea-card.coming-soon-card:hover .ea-card-img-wrap img {
  transform: none;
}

.bw-tv-img::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.05) 0px,
    rgba(255, 255, 255, 0.05) 1px,
    rgba(20, 26, 23, 0.14) 2px,
    rgba(20, 26, 23, 0.14) 4px
  );
  pointer-events: none;
}

.ea-card-body {
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-width: 0;
}

.ea-card-top-row {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 0.65rem;
}

.ea-badge-pill {
  background: var(--brand-primary-tint);
  color: var(--brand-primary-deep);
  border: 1px solid rgba(77, 107, 87, 0.28);
  padding: 0.2rem 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  border-radius: var(--radius-editorial);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.coming-soon-badge {
  background: var(--surface-alt);
  color: var(--ink-muted);
  border-color: var(--border-line);
}

.ea-card-img-wrap {
  width: 100%;
  aspect-ratio: 16 / 10;
  margin-bottom: 1rem;
  background: var(--surface-alt);
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-line);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
}

.ea-card-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.25s ease;
}

.ea-card:hover .ea-card-img-wrap img {
  transform: scale(1.02);
}

.ea-card-body h3 {
  font-family: var(--font-display);
  font-size: 1.55rem;
  font-weight: 400;
  color: var(--ink-primary);
  margin-bottom: 0.45rem;
  line-height: 1.15;
}

.ea-meta-tags {
  display: flex;
  gap: 0.45rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

/* Pair tag (e.g. XAUUSD) color */
.meta-tag {
  background: var(--xau-tag-light-bg);
  color: var(--xau-tag-light-text);
  border: 1px solid var(--xau-tag-light-border);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 0.16rem 0.5rem;
  border-radius: var(--radius-editorial);
  font-weight: 600;
}

.meta-tag.strategy-type {
  background: var(--brand-primary-tint);
  color: var(--brand-primary-deep);
  border-color: rgba(77, 107, 87, 0.25);
}

.ea-card-desc {
  color: var(--ink-soft);
  font-size: 0.9rem;
  line-height: 1.55;
  margin-bottom: 1.15rem;
  flex-grow: 1;
}

.ea-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border-line);
  padding-top: 0.9rem;
  margin-top: auto;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.ea-card-price {
  font-family: var(--font-mono);
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.coming-soon-price {
  color: var(--ink-muted);
  font-size: 0.85rem;
}

.dynamic-action-pill {
  background: var(--brand-primary);
  color: #ffffff;
  padding: 0.45rem 0.85rem;
  border-radius: var(--radius-editorial);
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: background 0.2s ease;
}

.coming-soon-pill {
  background: var(--surface-alt);
  color: var(--ink-muted);
  border: 1px solid var(--border-line);
}

.ea-card:not(.coming-soon-card):hover .dynamic-action-pill {
  background: var(--brand-primary-deep);
}

/* INDIVIDUAL EA SHOWCASE PAGE (Matched to XAUUSD tag blue) */
.strategy-rules-container-full {
  background: var(--surface-dark-elevated);
  padding: 1.75rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--xau-tag-dark-border);
  margin-bottom: 1.75rem;
  min-width: 0;
}

.detail-top-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
}

.section-detail .detail-xau-tag {
  background: var(--xau-tag-dark-bg);
  color: var(--xau-tag-dark-text);
  border: 1px solid var(--xau-tag-dark-border);
}

.detail-inline-pic-wrap {
  width: 100%;
  max-width: 480px;
  aspect-ratio: 16 / 10;
  margin: 0 auto 1.2rem auto;
  border-radius: var(--radius-editorial);
  overflow: hidden;
  background: var(--surface-dark);
  border: 1px solid var(--border-dark);
  min-width: 0;
}

.detail-inline-pic-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.strategy-rules-container-full h2 {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 400;
  color: var(--xau-tag-dark-text);
  margin-bottom: 0.4rem;
  line-height: 1.15;
}

.detail-lead-desc {
  color: var(--ink-on-dark-muted);
  font-size: 0.94rem;
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.detail-sub-heading {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--xau-tag-dark-text);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.75rem;
}

.floating-rules-grid {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 0.5rem;
  width: 100%;
}

.floating-rule-card {
  background: var(--surface-dark);
  padding: 0.85rem 1rem;
  border-radius: var(--radius-editorial);
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  font-size: 0.88rem;
  color: var(--ink-on-dark);
  width: 100%;
}

.floating-rule-card.dos {
  border-left: 3px solid #4ade80;
  border-top: 1px solid var(--border-dark);
  border-right: 1px solid var(--border-dark);
  border-bottom: 1px solid var(--border-dark);
}

.floating-rule-card.dos i {
  color: #4ade80;
  margin-top: 0.2rem;
}

.floating-rule-card.dont {
  border-left: 3px solid #fb923c;
  border-top: 1px solid var(--border-dark);
  border-right: 1px solid var(--border-dark);
  border-bottom: 1px solid var(--border-dark);
}

.floating-rule-card.dont i {
  color: #fb923c;
  margin-top: 0.2rem;
}

.showcase-bottom-row-two {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 56px;
  align-items: stretch;
  margin-bottom: 1.75rem;
  width: 100%;
}

.showcase-sub-box {
  background: var(--surface-dark-elevated);
  padding: 1.35rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--xau-tag-dark-border);
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  min-width: 0;
}

.sub-box-header h3 {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--xau-tag-dark-text);
}

.sub-box-header p, .sub-box-caption {
  font-size: 0.8rem;
  color: var(--ink-on-dark-muted);
  margin-top: 0.2rem;
}

.pricing-options-stack {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.price-tier-row {
  background: var(--surface-dark);
  padding: 0.65rem 0.8rem;
  border-radius: var(--radius-editorial);
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid var(--border-dark);
  gap: 0.5rem;
}

.tier-info-left {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
}

.tier-title-label {
  font-size: 0.74rem;
  color: var(--ink-on-dark-muted);
  font-weight: 500;
}

.tier-price-val {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  color: #4ade80;
}

.tier-price-val.free {
  color: var(--xau-tag-dark-text);
}

.tier-btn-right {
  flex-shrink: 0;
}

.btn {
  background: var(--xau-tag-dark-bg);
  color: var(--xau-tag-dark-text);
  border: 1px solid var(--xau-tag-dark-border);
  padding: 0.48rem 0.8rem;
  border-radius: var(--radius-editorial);
  font-weight: 600;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  font-size: 0.8rem;
  transition: background 0.2s ease, opacity 0.2s ease;
}

.btn:hover {
  opacity: 0.92;
}

.btn.demo {
  background: var(--xau-tag-dark-bg);
  color: var(--xau-tag-dark-text);
  border: 1px solid var(--xau-tag-dark-border);
}

.btn.buy {
  background: var(--brand-primary);
  color: #ffffff;
  border-color: var(--brand-primary);
}

.btn.buy:hover {
  background: var(--brand-primary-deep);
}

.metrics-mini-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.45rem;
}

.metric-mini-item {
  background: var(--surface-dark);
  padding: 0.55rem 0.35rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-dark);
  text-align: center;
}

.metric-mini-label {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  color: var(--ink-on-dark-muted);
  margin-bottom: 0.15rem;
  text-transform: uppercase;
}

.metric-mini-val {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--xau-tag-dark-text);
}

.myfxbook-verify-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  background: var(--surface-dark);
  border: 1px solid var(--xau-tag-dark-border);
  border-radius: var(--radius-editorial);
  padding: 0.8rem 0.95rem;
  text-decoration: none;
  color: var(--ink-on-dark);
  transition: background 0.2s ease;
}

.myfxbook-verify-box:hover {
  background: var(--xau-tag-dark-bg);
}

.myfxbook-verify-left {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}

.myfxbook-badge-icon {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-editorial);
  background: var(--xau-tag-dark-bg);
  color: var(--xau-tag-dark-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.myfxbook-verify-title {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--xau-tag-dark-text);
}

.myfxbook-verify-sub {
  font-size: 0.73rem;
  color: var(--ink-on-dark-muted);
}

.myfxbook-ext-icon {
  color: var(--xau-tag-dark-text);
  font-size: 0.85rem;
  flex-shrink: 0;
}

.youtube-sliding-section {
  background: var(--surface-dark-elevated);
  padding: 1.5rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--xau-tag-dark-border);
}

.youtube-sliding-section h3 {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--xau-tag-dark-text);
}

.videos-horizontal-strip {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  margin-top: 0.85rem;
}

.video-thumb-card {
  min-width: 260px;
  flex: 0 0 260px;
  background: var(--surface-dark);
  padding: 0.85rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-dark);
}

.video-thumb-card h4 {
  font-size: 0.85rem;
  color: var(--xau-tag-dark-text);
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.video-wrapper-small {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  overflow: hidden;
  border-radius: var(--radius-editorial);
}

.video-wrapper-small iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

@media (max-width: 720px) {
  .navbar {
    padding: 0.95rem 1.1rem;
  }

  .content-section {
    padding: 2.75rem 1.1rem 3.5rem 1.1rem;
  }

  .section-home {
    padding: 0;
  }

  .home-stage-band {
    min-height: 76vh;
    padding: 4rem 1.25rem;
  }

  .home-service-gallery {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.6rem;
    max-width: 100%;
  }

  .home-service-card img {
    height: 76px;
  }

  .broker-drift-circle {
    width: 58px;
    height: 58px;
  }

  .products-grid, .showcase-bottom-row-two, .support-layout-grid {
    gap: 28px;
    grid-template-columns: 1fr;
  }
}

/* Support & Email Cards */
.support-layout-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 56px;
  margin-top: 1.25rem;
}

.support-card {
  background: var(--surface-card);
  padding: 1.75rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-line);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
}

.support-card-header {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.support-card-header i {
  font-size: 1.5rem;
  color: var(--brand-primary);
}

.support-card-header h3 {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 400;
  color: var(--ink-primary);
}

.support-card-header p {
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.support-email-link {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--brand-secondary);
  text-decoration: none;
  background: var(--surface-alt);
  padding: 0.75rem 1rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-line);
  overflow-wrap: anywhere;
}

.support-meta {
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.live-chat-slot {
  background: var(--surface-alt);
  border: 1px dashed var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.chat-placeholder-title {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--brand-primary-deep);
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.chat-placeholder-sub {
  font-size: 0.82rem;
  color: var(--ink-soft);
}

/* Policy Card */
.policy-card-white {
  background: var(--surface-card);
  color: var(--ink-primary);
  padding: 2rem 1.75rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-line);
}

.policy-card-white h2 {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 400;
  color: var(--ink-primary);
  margin-bottom: 0.35rem;
}

.policy-card-white .policy-date {
  font-family: var(--font-mono);
  color: var(--ink-muted);
  font-size: 0.82rem;
  margin-bottom: 1.5rem;
}

.policy-card-white p {
  color: var(--ink-soft);
  margin-bottom: 1rem;
  font-size: 0.94rem;
}

.policy-card-white h3 {
  color: var(--ink-primary);
  font-size: 1.05rem;
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

/* Official Footer */
.footer {
  background: var(--surface-dark);
  border-top: 1px solid var(--border-dark);
  color: var(--ink-on-dark-muted);
  padding: 3.25rem 1.5rem 1.75rem 1.5rem;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.35fr repeat(3, minmax(170px, 1fr));
  gap: 2.25rem;
  margin-bottom: 2.25rem;
}

@media (max-width: 920px) {
  .footer-container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.75rem;
  }
}

@media (max-width: 560px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.footer-logo {
  font-family: var(--font-display);
  font-size: 1.65rem;
  font-weight: 400;
  color: var(--ink-on-dark);
  margin-bottom: 0.65rem;
  display: inline-block;
}

.footer-brand-col p {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--ink-on-dark-muted);
  max-width: 340px;
}

.footer-social-row {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: 1rem;
}

.footer-social-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-editorial);
  background: var(--surface-dark-elevated);
  border: 1px solid var(--border-dark);
  color: var(--ink-on-dark);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.82rem;
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.footer-social-btn:hover {
  border-color: var(--xau-tag-dark-border);
  background: var(--xau-tag-dark-bg);
}

.footer-col h4 {
  font-family: var(--font-mono);
  color: var(--ink-on-dark);
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.9rem;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-links a {
  color: var(--ink-on-dark-muted);
  text-decoration: none;
  font-size: 0.87rem;
  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: var(--xau-tag-dark-text);
}

.footer-ea-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.footer-ea-link.is-muted {
  color: #8f9692;
}

.footer-ea-tag {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 600;
  padding: 0.1rem 0.42rem;
  border-radius: var(--radius-editorial);
  text-transform: uppercase;
}

.footer-ea-tag.live-tag {
  background: var(--brand-primary-tint);
  color: var(--brand-primary-deep);
}

.footer-ea-tag.soon-tag {
  background: rgba(255, 255, 255, 0.08);
  color: var(--ink-on-dark-muted);
}

.footer-bottom {
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 1.35rem;
  border-top: 1px solid var(--border-dark);
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--ink-on-dark-muted);
}

/* Modal & Payment Selector */
.modal {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(20, 26, 23, 0.65);
  backdrop-filter: blur(4px);
  z-index: 2000;
  justify-content: center;
  align-items: center;
  padding: 1.5rem;
  overflow-y: auto;
}

.modal.open {
  display: flex;
}

.modal-box {
  background: var(--surface-paper);
  color: var(--ink-primary);
  padding: 2rem;
  border-radius: var(--radius-editorial);
  width: 100%;
  max-width: 450px;
  border: 1px solid var(--border-line);
  text-align: center;
  position: relative;
  box-shadow: 0 20px 48px rgba(20, 26, 23, 0.25);
  margin: auto;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-box h3 {
  font-family: var(--font-display);
  color: var(--ink-primary);
  font-size: 1.65rem;
  font-weight: 400;
}

.payment-method-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  background: var(--surface-alt);
  padding: 0.3rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-line);
  margin-bottom: 1.1rem;
}

.payment-tab {
  background: transparent;
  color: var(--ink-muted);
  border: none;
  padding: 0.6rem 0.5rem;
  border-radius: var(--radius-editorial);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  transition: background 0.2s ease, color 0.2s ease;
}

.payment-tab.active {
  background: var(--surface-card);
  color: var(--ink-primary);
  border: 1px solid var(--border-line);
}

.payment-sub-hint {
  font-size: 0.8rem;
  color: var(--ink-soft);
  margin-bottom: 0.85rem;
}

.crypto-currency-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  margin-bottom: 0.9rem;
}

.crypto-currency-row label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--ink-muted);
  text-transform: uppercase;
}

.crypto-currency-row select {
  width: 100%;
  background: var(--surface-card);
  color: var(--ink-primary);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 0.6rem 0.75rem;
  font-size: 0.88rem;
}

.crypto-pay-btn {
  width: 100%;
  padding: 0.7rem 1rem;
  font-size: 0.88rem;
  background: var(--brand-secondary);
  color: #ffffff;
  border-color: var(--brand-secondary);
}

.crypto-invoice-box {
  margin-top: 1rem;
  background: var(--surface-alt);
  border: 1px solid var(--border-line);
  border-radius: var(--radius-editorial);
  padding: 0.9rem;
  text-align: left;
}

.invoice-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--ink-muted);
  text-transform: uppercase;
  font-weight: 600;
}

.crypto-amount-text {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--ink-primary);
  margin: 0.2rem 0 0.6rem 0;
}

.crypto-address-box {
  background: var(--surface-card);
  padding: 0.55rem 0.7rem;
  border-radius: var(--radius-editorial);
  border: 1px solid var(--border-line);
  word-break: break-all;
  margin-bottom: 0.6rem;
}

.crypto-address-box code {
  font-size: 0.78rem;
  color: var(--ink-primary);
}

.invoice-status-text {
  font-size: 0.8rem;
  color: var(--ink-soft);
  margin-bottom: 0.75rem;
}

.crypto-actions-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.crypto-actions-row .btn {
  flex: 1;
}

.close-modal {
  position: absolute;
  top: 14px;
  right: 18px;
  font-size: 1.6rem;
  color: var(--ink-muted);
  cursor: pointer;
  z-index: 10;
}

.modal-price-display {
  font-family: var(--font-mono);
  font-size: 1.4rem;
  color: var(--brand-primary-deep);
  font-weight: 600;
  margin: 0.45rem 0 1rem 0;
}

.loading-status-copy {
  color: var(--ink-soft);
  font-size: 0.88rem;
}

.success-heading {
  color: var(--brand-primary-deep);
  font-size: 1.1rem;
  margin-bottom: 0.4rem;
}

.license-helper-text {
  color: var(--ink-soft);
  font-size: 0.86rem;
}

.full-width-btn {
  width: 100%;
  margin-top: 0.5rem;
}

.license-box-code {
  background: var(--surface-alt);
  border: 1px dashed var(--brand-primary);
  padding: 0.85rem;
  border-radius: var(--radius-editorial);
  margin: 1rem 0;
}

.license-box-code code {
  color: var(--ink-primary);
  font-size: 1.05rem;
  font-weight: 600;
}

.hidden {
  display: none !important;
}

.spinner {
  width: 34px;
  height: 34px;
  border: 3px solid var(--border-line);
  border-top: 3px solid var(--brand-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 0.85rem auto;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Buyer Email Input in Checkout Modal */
.checkout-email-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  margin-bottom: 1rem;
  text-align: left;
}

.checkout-email-group label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--ink-muted);
  text-transform: uppercase;
}

.checkout-email-group input {
  width: 100%;
  background: var(--surface-card);
  border: 1px solid var(--border-line);
  color: var(--ink-primary);
  padding: 0.6rem 0.75rem;
  border-radius: var(--radius-editorial);
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s ease;
}

.checkout-email-group input:focus {
  border-color: var(--brand-primary);
}

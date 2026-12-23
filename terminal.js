/* Tradoquent Signal Terminal – terminal.js (v3). Loaded after script.js, tq-chart.js and the Lightweight Charts file. */
(function () {
  'use strict';

  /* ===== EDIT THIS IF NEEDED ===== */
  var CFG = { DEFAULT_MODE: 'tq' };   // 'tq' = Tradoquent chart (drawings saved), 'tv' = TradingView widget
  /* =============================== */

  var API = (typeof API_BASE_URL !== 'undefined' && API_BASE_URL) ? API_BASE_URL : 'https://itbgtofruhenrtt6z2g2up34vq0ibksi.lambda-url.eu-north-1.on.aws';
  var TV_SRC = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
  var LS = 'tq_terminal_v1';

  var FEEDS = [['OANDA', 'OANDA'], ['FX', 'FXCM'], ['FX_IDC', 'TradingView (FX_IDC)'], ['FOREXCOM', 'FOREX.com'], ['PEPPERSTONE', 'Pepperstone'], ['ICMARKETS', 'IC Markets'], ['CAPITALCOM', 'Capital.com'], ['EIGHTCAP', 'Eightcap'], ['VANTAGE', 'Vantage'], ['SAXO', 'Saxo']];
  var SYMBOLS = ['XAUUSD', 'EURUSD', 'GBPUSD', 'USDJPY', 'GBPJPY', 'AUDUSD', 'USDCAD', 'USDCHF', 'XAGUSD'];
  var TFS = [['5', '5m'], ['15', '15m'], ['30', '30m'], ['60', '1H'], ['240', '4H'], ['D', '1D']];
  var TF_LABEL = { '1': 'M1', '5': 'M5', '15': 'M15', '30': 'M30', '60': 'H1', '240': 'H4', 'D': 'D1' };

  var FALLBACK_INDICATORS = [1, 2, 3, 4, 5, 6, 7].map(function (n) {
    return { id: 'type-' + n, name: n === 1 ? 'Type 1 · Liquidity' : 'Type ' + n, description: n === 1 ? 'Level liquidity zones' : 'Placeholder indicator ' + n };
  });

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function loadState() { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } }
  function saveState(s) { try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) { /* storage blocked */ } }
  function fmtPrice(sym, n) {
    n = Number(n); if (!isFinite(n)) return '—';
    var d = /JPY/.test(sym) ? 3 : /XAU|XAG|US30|NAS|SPX|BTC|ETH/.test(sym) ? 2 : 5;
    return n.toFixed(d);
  }
  function fmtDate(iso) {
    var d = new Date(iso); if (isNaN(d)) return '—';
    return d.toLocaleString(undefined, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  function rr(s) { var risk = Math.abs(s.entry - s.sl), reward = Math.abs(s.tp - s.entry); return risk > 0 ? (reward / risk).toFixed(2) : '—'; }
  function valuePerUnit(sym, price) {
    if (sym === 'XAUUSD') return 100;
    if (sym === 'XAGUSD') return 5000;
    if (/USD$/.test(sym) && sym.length === 6) return 100000;
    if (/^USD/.test(sym) && sym.length === 6) return price ? 100000 / price : null;
    if (/JPY$/.test(sym) && sym.length === 6) return 100000 / 150;
    return null;
  }
  function calcLot(balance, riskPct, s) {
    var vpu = valuePerUnit(s.symbol, s.entry), dist = Math.abs(s.entry - s.sl);
    if (!vpu || !dist || !(balance > 0)) return null;
    var riskUsd = balance * riskPct / 100;
    return { lot: Math.floor((riskUsd / (dist * vpu)) * 100) / 100, riskUsd: riskUsd };
  }

  /* ---------- TradingView widget (free) ---------- */
  function mountTv(container, cfg) {
    container.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'tradingview-widget-container'; wrap.style.cssText = 'height:100%;width:100%';
    var inner = document.createElement('div');
    inner.className = 'tradingview-widget-container__widget'; inner.style.cssText = 'height:100%;width:100%';
    var s = document.createElement('script');
    s.type = 'text/javascript'; s.async = true; s.src = TV_SRC; s.innerHTML = JSON.stringify(cfg);
    wrap.appendChild(inner); wrap.appendChild(s); container.appendChild(wrap);
  }
  function baseCfg(symbol, interval, theme) {
    return {
      autosize: true, symbol: symbol, interval: interval, timezone: 'Etc/UTC', theme: theme, style: '1', locale: 'en',
      backgroundColor: theme === 'dark' ? '#131722' : '#ffffff', enable_publishing: false, withdateranges: true,
      hide_side_toolbar: false, allow_symbol_change: true, save_image: true, details: false, hotlist: false, calendar: false,
      studies: [], support_host: 'https://www.tradingview.com'
    };
  }

  /* ---------- API ---------- */
  function getJson(path) {
    return fetch(API + path, { headers: { Accept: 'application/json' } }).then(function (r) {
      return r.json().then(function (d) { if (!r.ok || d.success === false) throw new Error(d.message || r.status); return d; });
    });
  }
  function demoSignals() {
    var now = Date.now(), H = 3600e3;
    function mk(i, ind, sym, tf, side, e, sl, tp, st, ago) {
      return { signalId: 'demo-' + i, indicatorId: ind, symbol: sym, tf: tf, side: side, entry: e, sl: sl, tp: tp, status: st, createdAt: new Date(now - ago * H).toISOString() };
    }
    return [
      mk(1, 'type-1', 'XAUUSD', '15', 'BUY', 2650.5, 2645, 2661.5, 'OPEN', 0.5),
      mk(2, 'type-2', 'EURUSD', '60', 'SELL', 1.0850, 1.0880, 1.0790, 'WIN', 9),
      mk(3, 'type-1', 'XAUUSD', '15', 'SELL', 2662, 2667, 2652, 'LOSS', 26),
      mk(4, 'type-3', 'GBPUSD', '60', 'BUY', 1.2700, 1.2670, 1.2760, 'BE', 50)
    ];
  }

  /* ================= TERMINAL PAGE ================= */
  function initTerminal() {
    var root = $('tq-terminal-root'); if (!root) return;
    var st = loadState();
    var state = {
      mode: (st.mode === 'tv' || st.mode === 'tq') ? st.mode : CFG.DEFAULT_MODE,    // what the visitor chose
      view: 'tv',                                                                  // what is on screen right now
      feed: st.feed || 'OANDA', symbol: st.symbol || 'XAUUSD', tf: st.tf || '15', theme: st.theme || 'dark',
      selected: st.selected || null, balance: st.balance || 1000, risk: st.risk || 1, filter: 'ALL',
      chartInd: st.chartInd || {}, color: st.color || '#3b82f6',
      indicators: [], signals: [], demo: false
    };
    if (!FEEDS.some(function (f) { return f[0] === state.feed; })) state.feed = 'OANDA';
    if (!TFS.some(function (t) { return t[0] === state.tf; })) state.tf = '15';
    function persist() { saveState({ mode: state.mode, feed: state.feed, symbol: state.symbol, tf: state.tf, theme: state.theme, selected: state.selected, balance: state.balance, risk: state.risk, chartInd: state.chartInd, color: state.color }); }

    function fillSelect(id, items, cur) {
      $(id).innerHTML = items.map(function (it) {
        var v = Array.isArray(it) ? it[0] : it, l = Array.isArray(it) ? it[1] : it;
        return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(l) + '</option>';
      }).join('');
    }
    fillSelect('tq-feed', FEEDS, state.feed); fillSelect('tq-symbol', SYMBOLS, state.symbol); fillSelect('tq-tf', TFS, state.tf);
    $('tq-balance').value = state.balance; $('tq-risk').value = state.risk; $('tq-color').value = state.color;

    function note(msg) { var n = $('tq-mode-note'); n.textContent = msg || ''; n.style.display = msg ? 'block' : 'none'; }

    /* ---------- Tradoquent chart (own drawing tools) ---------- */
    var tq = null;
    function destroyTq() { if (tq) { try { tq.destroy(); } catch (e) { /* gone */ } tq = null; } }
    function syncToolButtons(tool) {
      Array.prototype.forEach.call(document.querySelectorAll('#tq-draw-bar [data-tool]'), function (b) { b.classList.toggle('is-on', b.getAttribute('data-tool') === tool); });
    }
    function syncIndButtons() {
      Array.prototype.forEach.call(document.querySelectorAll('#tq-ind-bar [data-i]'), function (b) { b.classList.toggle('is-on', !!state.chartInd[b.getAttribute('data-i')]); });
    }
    function tqSignals() {
      var sel = state.selected || [];
      return state.demo ? [] : state.signals.filter(function (s) { return sel.indexOf(s.indicatorId) > -1; });
    }
    function mountTq() {
      destroyTq();
      if (!window.TqChart || !window.LightweightCharts) return Promise.reject(new Error('The chart files could not be loaded.'));
      var el = $('tq-chart'); el.innerHTML = '';
      tq = window.TqChart.create(el, { apiBase: API, theme: state.theme, onTool: syncToolButtons });
      var mine = tq;
      tq.setColor(state.color); tq.setIndicators(state.chartInd); tq.setSignals(tqSignals());
      return tq.loadSymbol(state.symbol, state.tf).then(function () { if (mine !== tq) return; syncToolButtons('cursor'); });
    }
    function setBars(show) {
      $('tq-draw-bar').style.display = show ? '' : 'none';
      $('tq-ind-bar').style.display = show ? '' : 'none';
      $('tq-chart-wrap').classList.toggle('has-draw-bar', !!show);
    }

    /* ---------- chart rendering (both modes) ---------- */
    function renderChart() {
      root.setAttribute('data-tq-theme', state.theme);
      $('tq-theme-label').textContent = state.theme === 'dark' ? 'Light mode' : 'Dark mode';
      $('tq-mode-tv').classList.toggle('is-on', state.mode === 'tv');
      $('tq-mode-pro').classList.toggle('is-on', state.mode === 'tq');
      if (state.mode === 'tq') {
        note(''); state.view = 'tq';
        $('tq-feed-field').style.display = 'none'; setBars(true); syncIndButtons();
        $('tq-credit-text').innerHTML = 'Tradoquent Chart built with <a href="https://www.tradingview.com/lightweight-charts/" target="_blank" rel="noopener noreferrer">TradingView Lightweight Charts&trade;</a>. Draw with the left toolbar &mdash; your drawings and indicators are saved in this browser until you delete them. Signals are drawn automatically.';
        return mountTq().catch(function (err) {
          destroyTq(); state.view = 'tv';
          note((err && err.message ? err.message : 'Candle data is not available.') + ' Showing the TradingView chart instead.');
          renderTv();
        });
      }
      state.view = 'tv'; destroyTq(); renderTv();
    }
    function renderTv() {
      root.setAttribute('data-tq-theme', state.theme);
      $('tq-feed-field').style.display = ''; setBars(false);
      $('tq-credit-text').textContent = "Use the chart's own toolbar for indicators, drawing tools and symbol search. TradingView's free chart cannot save drawings after a refresh - use the Tradoquent chart for that. If a broker feed shows no data, TradingView does not allow that feed on free website charts - use OANDA or FXCM.";
      mountTv($('tq-chart'), baseCfg(state.feed + ':' + state.symbol, state.tf, state.theme));
    }
    $('tq-mode-tv').addEventListener('click', function () { state.mode = 'tv'; persist(); renderChart(); });
    $('tq-mode-pro').addEventListener('click', function () { state.mode = 'tq'; persist(); renderChart(); });

    ['tq-feed', 'tq-symbol', 'tq-tf'].forEach(function (id) {
      $(id).addEventListener('change', function () {
        state.feed = $('tq-feed').value; state.symbol = $('tq-symbol').value; state.tf = $('tq-tf').value; persist();
        if (state.view === 'tq' && tq) {
          tq.setSignals(tqSignals());
          tq.loadSymbol(state.symbol, state.tf).catch(function (err) { note((err && err.message ? err.message : 'Candle data is not available.') + ' Showing the TradingView chart instead.'); destroyTq(); state.view = 'tv'; renderTv(); });
        } else renderChart();
      });
    });
    $('tq-theme-btn').addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark'; persist();
      if (state.view === 'tq' && tq) { root.setAttribute('data-tq-theme', state.theme); $('tq-theme-label').textContent = state.theme === 'dark' ? 'Light mode' : 'Dark mode'; tq.setTheme(state.theme); }
      else renderChart();
    });
    $('tq-full-btn').addEventListener('click', function () {
      var el = $('tq-chart-wrap');
      if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen();
    });

    /* drawing toolbar */
    $('tq-draw-bar').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tool]'); if (!b || !tq) return;
      tq.setTool(b.getAttribute('data-tool')); syncToolButtons(tq.getTool());
    });
    $('tq-color').addEventListener('input', function () { state.color = this.value; persist(); if (tq) tq.setColor(state.color); });
    $('tq-del-btn').addEventListener('click', function () { if (tq) tq.deleteSelected(); });
    $('tq-clear-btn').addEventListener('click', function () {
      if (!tq) return;
      if (window.confirm('Delete ALL your drawings on ' + state.symbol + '? This cannot be undone.')) tq.clearAll();
    });
    $('tq-ind-bar').addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (!b || !tq) return;
      var k = b.getAttribute('data-i'); state.chartInd[k] = !state.chartInd[k]; persist(); syncIndButtons(); tq.setIndicators(state.chartInd);
    });

    /* ---------- Tradoquent indicators + signals panel ---------- */
    function renderIndicators() {
      if (!state.selected) state.selected = state.indicators.slice(0, 1).map(function (i) { return i.id; });
      $('tq-ind-list').innerHTML = state.indicators.map(function (i) {
        var on = state.selected.indexOf(i.id) > -1;
        return '<label class="tq-ind' + (on ? ' is-on' : '') + '"><input type="checkbox" data-ind="' + esc(i.id) + '"' + (on ? ' checked' : '') + '>' +
          '<span><span class="tq-ind-name">' + esc(i.name) + '</span><br><span class="tq-ind-desc">' + esc(i.description || '') + '</span></span></label>';
      }).join('');
    }
    $('tq-ind-list').addEventListener('change', function (e) {
      var id = e.target.getAttribute('data-ind'); if (!id) return;
      var i = state.selected.indexOf(id);
      if (e.target.checked && i < 0) state.selected.push(id);
      if (!e.target.checked && i > -1) state.selected.splice(i, 1);
      persist(); renderIndicators(); loadSignals();
    });
    $('tq-ind-all').addEventListener('click', function () { state.selected = state.indicators.map(function (i) { return i.id; }); persist(); renderIndicators(); loadSignals(); });
    $('tq-ind-none').addEventListener('click', function () { state.selected = []; persist(); renderIndicators(); loadSignals(); });

    function onRisk() {
      state.balance = Math.max(0, parseFloat($('tq-balance').value) || 0);
      state.risk = Math.min(100, Math.max(0.1, parseFloat($('tq-risk').value) || 1));
      persist(); renderSignals();
    }
    $('tq-balance').addEventListener('input', onRisk); $('tq-risk').addEventListener('input', onRisk);

    $('tq-filters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]'); if (!b) return;
      state.filter = b.getAttribute('data-f');
      Array.prototype.forEach.call($('tq-filters').children, function (c) { c.classList.toggle('is-on', c === b); });
      renderSignals();
    });

    function indName(id) { var m = state.indicators.filter(function (i) { return i.id === id; })[0]; return m ? m.name : id; }
    function renderSignals() {
      var sel = state.selected || [];
      var list = state.signals.filter(function (s) { return sel.indexOf(s.indicatorId) > -1; });
      var c = { OPEN: 0, WIN: 0, LOSS: 0, BE: 0 };
      list.forEach(function (s) { c[s.status] = (c[s.status] || 0) + 1; });
      var decided = c.WIN + c.LOSS;
      $('st-total').textContent = list.length; $('st-win').textContent = c.WIN; $('st-loss').textContent = c.LOSS; $('st-be').textContent = c.BE;
      $('st-rate').textContent = decided ? Math.round(c.WIN / decided * 100) + '%' : '—';
      var shown = list.filter(function (s) { return state.filter === 'ALL' || s.status === state.filter; });
      $('tq-demo-banner').style.display = state.demo ? 'block' : 'none';
      if (!sel.length) { $('tq-signals').innerHTML = '<div class="tq-empty">Select at least one indicator to see its signals.</div>'; return; }
      if (!shown.length) { $('tq-signals').innerHTML = '<div class="tq-empty">No signals yet for this selection. New signals appear here automatically.</div>'; return; }
      $('tq-signals').innerHTML = shown.map(function (s) {
        var lot = calcLot(state.balance, state.risk, s), side = String(s.side).toUpperCase();
        var lotHtml = lot
          ? (lot.lot >= 0.01 ? '<span>Lot size: <strong>' + lot.lot.toFixed(2) + '</strong></span>' : '<span>Lot size: <strong>&lt; 0.01</strong> (balance too small for this stop)</span>') +
            '<span>Risk: <strong>$' + lot.riskUsd.toFixed(2) + '</strong> (' + state.risk + '% of $' + Number(state.balance).toLocaleString() + ')</span>'
          : '<span>Lot size not available for this symbol.</span>';
        return '<article class="tq-signal ' + (side === 'BUY' ? 'is-buy' : 'is-sell') + '">' +
          '<div class="tq-sig-head"><span class="tq-side">' + esc(side) + '</span><span class="tq-sym">' + esc(s.symbol) + '</span>' +
          '<span class="tq-meta">' + esc(TF_LABEL[s.tf] || s.tf) + ' · ' + esc(indName(s.indicatorId)) + '</span>' +
          '<span class="tq-status st-' + esc(s.status) + '">' + esc(s.status === 'BE' ? 'BREAK EVEN' : s.status) + '</span></div>' +
          '<div class="tq-levels"><div class="tq-level"><span>Entry</span><b>' + fmtPrice(s.symbol, s.entry) + '</b></div>' +
          '<div class="tq-level sl"><span>Stop Loss</span><b>' + fmtPrice(s.symbol, s.sl) + '</b></div>' +
          '<div class="tq-level tp"><span>Take Profit</span><b>' + fmtPrice(s.symbol, s.tp) + '</b></div>' +
          '<div class="tq-level"><span>Risk : Reward</span><b>1 : ' + rr(s) + '</b></div></div>' +
          '<div class="tq-lot">' + lotHtml + '</div>' +
          '<div class="tq-sig-foot"><span>' + esc(fmtDate(s.createdAt)) + (s.closedAt ? ' → closed ' + esc(fmtDate(s.closedAt)) : '') + '</span>' +
          '<button type="button" class="tq-link-btn" data-view="' + esc(s.signalId) + '"><i class="fa-solid fa-chart-line"></i> Show on chart</button></div></article>';
      }).join('');
    }
    $('tq-signals').addEventListener('click', function (e) {
      var b = e.target.closest('[data-view]'); if (!b) return;
      var s = state.signals.filter(function (x) { return x.signalId === b.getAttribute('data-view'); })[0]; if (!s) return;
      state.symbol = s.symbol; state.tf = String(s.tf || state.tf);
      if (SYMBOLS.indexOf(state.symbol) < 0) { SYMBOLS.push(state.symbol); fillSelect('tq-symbol', SYMBOLS, state.symbol); }
      $('tq-symbol').value = state.symbol; $('tq-tf').value = state.tf; persist();
      if (state.view === 'tq' && tq) {
        var t0 = Math.floor(new Date(s.createdAt).getTime() / 1000);
        tq.setSignals(tqSignals());
        tq.loadSymbol(state.symbol, state.tf).then(function () { tq.focusTime(t0); }).catch(function () { /* keep current chart */ });
      } else renderChart();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    function loadSignals() {
      var q = '/api/signals?limit=200&indicators=' + encodeURIComponent((state.selected || []).join(','));
      return getJson(q).then(function (d) { state.signals = d.signals || []; state.demo = false; })
        .catch(function () { state.signals = demoSignals(); state.demo = true; })
        .then(function () { renderSignals(); if (state.view === 'tq' && tq) tq.setSignals(tqSignals()); });
    }
    getJson('/api/signals/indicators').then(function (d) { state.indicators = d.indicators; })
      .catch(function () { state.indicators = FALLBACK_INDICATORS; })
      .then(function () { renderIndicators(); loadSignals(); renderChart(); });
    setInterval(function () { if (!document.hidden) loadSignals(); }, 30000);
  }

  /* ================= HOME PREVIEW ================= */
  function initHome() {
    var box = $('tq-home-chart'); if (!box) return;
    var done = false;
    function mount() {
      if (done) return; done = true;
      var cfg = baseCfg('OANDA:XAUUSD', '15', 'dark');
      cfg.hide_side_toolbar = true; cfg.hide_top_toolbar = true; cfg.allow_symbol_change = false; cfg.withdateranges = false; cfg.save_image = false;
      mountTv($('tq-home-mount'), cfg);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { mount(); io.disconnect(); } }, { rootMargin: '300px' });
      io.observe(box);
    } else mount();
    var latest = $('tq-home-latest');
    if (latest) {
      getJson('/api/signals?limit=3').then(function (d) {
        if (!d.signals || !d.signals.length) { latest.style.display = 'none'; return; }
        latest.innerHTML = d.signals.map(function (s) {
          var side = String(s.side).toUpperCase();
          return '<span class="tq-home-chip"><b class="' + (side === 'BUY' ? 'buy' : 'sell') + '">' + esc(side) + '</b>' + esc(s.symbol) + ' · ' + esc(s.status) + '</span>';
        }).join('');
      }).catch(function () { latest.style.display = 'none'; });
    }
  }

  document.addEventListener('DOMContentLoaded', function () { initTerminal(); initHome(); });
})();

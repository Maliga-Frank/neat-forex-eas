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

  var FALLBACK_INDICATORS = [{ id: 'glisten-bars', name: 'Glisten Bars', description: 'Gold breakout EA - market entries with live SL/TP updates' }];

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function loadState() { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } }
  function saveState(s) { try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) { /* storage blocked */ } }
  function fmtPrice(sym, n) {
    n = Number(n); if (!isFinite(n) || n <= 0) return '—';
    var d = /JPY/.test(sym) ? 3 : /XAU|XAG|US30|NAS|SPX|BTC|ETH/.test(sym) ? 2 : 5;
    return n.toFixed(d);
  }
  function fmtDate(iso) {
    var d = new Date(iso); if (isNaN(d)) return '—';
    return d.toLocaleString(undefined, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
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
  /* ================= TERMINAL PAGE ================= */
  function initTerminal() {
    var root = $('tq-terminal-root'); if (!root) return;
    var st = loadState();
    var state = {
      mode: (st.mode === 'tv' || st.mode === 'tq') ? st.mode : CFG.DEFAULT_MODE,    // what the visitor chose
      view: 'tv',                                                                  // what is on screen right now
      feed: st.feed || 'OANDA', symbol: st.symbol || 'XAUUSD', tf: st.tf || '15', theme: st.theme || 'dark',
      selected: st.selected || null, filter: 'ALL', open: {},
      chartInd: st.chartInd || {}, color: st.color || '#3b82f6',
      indicators: [], signals: [], loaded: false, error: false
    };
    if (!FEEDS.some(function (f) { return f[0] === state.feed; })) state.feed = 'OANDA';
    if (!TFS.some(function (t) { return t[0] === state.tf; })) state.tf = '15';
    function persist() { saveState({ mode: state.mode, feed: state.feed, symbol: state.symbol, tf: state.tf, theme: state.theme, selected: state.selected, chartInd: state.chartInd, color: state.color }); }

    function fillSelect(id, items, cur) {
      $(id).innerHTML = items.map(function (it) {
        var v = Array.isArray(it) ? it[0] : it, l = Array.isArray(it) ? it[1] : it;
        return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(l) + '</option>';
      }).join('');
    }
    fillSelect('tq-feed', FEEDS, state.feed); fillSelect('tq-symbol', SYMBOLS, state.symbol); fillSelect('tq-tf', TFS, state.tf);
    $('tq-color').value = state.color;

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
      return state.signals.filter(function (s) { return sel.indexOf(s.indicatorId) > -1; });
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
        $('tq-credit-text').innerHTML = 'Built with <a href="https://www.tradingview.com/lightweight-charts/" target="_blank" rel="noopener noreferrer">TradingView Lightweight Charts</a>';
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
      $('tq-credit-text').textContent = '';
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

    $('tq-filters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]'); if (!b) return;
      state.filter = b.getAttribute('data-f');
      Array.prototype.forEach.call($('tq-filters').children, function (c) { c.classList.toggle('is-on', c === b); });
      renderSignals();
    });

    function indName(id) { var m = state.indicators.filter(function (i) { return i.id === id; })[0]; return m ? m.name : id; }
    function fmtShort(iso) { var d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString(undefined, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); }
    function pipsCell(s) {
      if (s.status === 'OPEN') return '<span class="tq-pips">open</span>';
      var p = Number(s.pips) || 0;
      return '<span class="tq-pips ' + (p > 0 ? 'pos' : p < 0 ? 'neg' : '') + '">' + (p > 0 ? '+' : '') + p.toFixed(1) + '</span>';
    }
    function detailHtml(s) {
      var ups = (s.updates || []).slice().reverse().map(function (u) {
        var parts = [];
        if (Math.abs(u.sl - u.prevSl) > 1e-9) parts.push('SL ' + fmtPrice(s.symbol, u.prevSl) + ' &rarr; <b>' + fmtPrice(s.symbol, u.sl) + '</b>');
        if (Math.abs(u.tp - u.prevTp) > 1e-9) parts.push('TP ' + fmtPrice(s.symbol, u.prevTp) + ' &rarr; <b>' + fmtPrice(s.symbol, u.tp) + '</b>');
        return '<li><span>' + esc(fmtShort(u.t)) + '</span>' + parts.join(' &middot; ') + '</li>';
      }).join('');
      var closed = s.status === 'OPEN' ? '' : '<div class="tq-d-item"><span>Closed</span><b>' + esc(fmtShort(s.closedAt)) + ' at ' + fmtPrice(s.symbol, s.closePrice) + (s.closeReason ? ' &middot; ' + esc(s.closeReason) : '') + '</b></div>';
      return '<div class="tq-detail">' +
        '<div class="tq-d-grid">' +
        '<div class="tq-d-item"><span>Opened</span><b>' + esc(fmtDate(s.createdAt)) + '</b></div>' +
        '<div class="tq-d-item"><span>Original SL / TP</span><b>' + fmtPrice(s.symbol, s.initialSl) + ' / ' + fmtPrice(s.symbol, s.initialTp) + '</b></div>' +
        '<div class="tq-d-item"><span>Current SL / TP</span><b>' + fmtPrice(s.symbol, s.sl) + ' / ' + fmtPrice(s.symbol, s.tp) + '</b></div>' + closed +
        '</div>' +
        '<div class="tq-d-title">SL / TP updates (' + (s.updates || []).length + ')</div>' +
        (ups ? '<ul class="tq-d-updates">' + ups + '</ul>' : '<p class="tq-d-none">No updates yet &mdash; the original levels are still active.</p>') +
        '<button type="button" class="tq-link-btn" data-view="' + esc(s.signalId) + '"><i class="fa-solid fa-chart-line"></i> Show on chart</button>' +
        '</div>';
    }
    function olderButton(show) {
      var btn = $('tq-older');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button'; btn.id = 'tq-older'; btn.className = 'btn demo'; btn.textContent = 'Show older trades';
        btn.style.marginTop = '.8rem';
        btn.addEventListener('click', function () { state.limit = state.signals.length + 30; loadSignals(); });
        $('tq-signals').insertAdjacentElement('afterend', btn);
      }
      btn.hidden = !show;
    }
    function renderSignals() {
      var sel = state.selected || [];
      var list = state.signals.filter(function (s) { return sel.indexOf(s.indicatorId) > -1; });
      var c = { OPEN: 0, WIN: 0, LOSS: 0, BE: 0 }, net = 0;
      var weekAgo = Date.now() - 7 * 86400000;
      olderButton(sel.length && (!state.limit || state.signals.length >= state.limit));
      list.filter(function (s) { return s.status === 'OPEN' || new Date(s.createdAt).getTime() >= weekAgo; }).forEach(function (s) { c[s.status] = (c[s.status] || 0) + 1; if (s.status !== 'OPEN') net += Number(s.pips) || 0; });
      var decided = c.WIN + c.LOSS;
      $('st-total').textContent = c.OPEN + c.WIN + c.LOSS + c.BE || 0; $('st-win').textContent = c.WIN; $('st-loss').textContent = c.LOSS; $('st-be').textContent = c.BE;
      $('st-rate').textContent = decided ? Math.round(c.WIN / decided * 100) + '%' : '—';
      $('st-pips').textContent = (net > 0 ? '+' : '') + net.toFixed(1);
      var shown = list.filter(function (s) { return state.filter === 'ALL' || s.status === state.filter; });
      var box = $('tq-signals');
      if (state.error && !state.loaded) { box.innerHTML = '<div class="tq-empty">Signals are temporarily unavailable. Please refresh in a moment.</div>'; return; }
      if (!sel.length) { box.innerHTML = '<div class="tq-empty">Select a signal source to see its trades.</div>'; return; }
      if (!shown.length) { box.innerHTML = '<div class="tq-empty">No trades to show for this selection. New trades appear here automatically.</div>'; return; }
      box.innerHTML = '<div class="tq-table-wrap"><table class="tq-table"><thead><tr><th>Opened</th><th>Trade #</th><th>Pair</th><th>Side</th><th>Entry</th><th>SL</th><th>TP</th><th>Status</th><th>Pips</th></tr></thead><tbody>' +
        shown.map(function (s) {
          var side = String(s.side).toUpperCase(), open = !!state.open[s.signalId];
          var moved = (s.updates || []).length ? ' <i class="fa-solid fa-rotate tq-moved" title="SL/TP updated ' + s.updates.length + ' time(s)"></i>' : '';
          return '<tr class="tq-row' + (open ? ' is-open' : '') + '" data-row="' + esc(s.signalId) + '">' +
            '<td>' + esc(fmtShort(s.createdAt)) + '</td><td class="mono">#' + esc(s.ticket || '') + '</td><td><b>' + esc(s.symbol) + '</b></td>' +
            '<td><span class="tq-side ' + (side === 'BUY' ? 'b' : 's') + '">' + esc(side) + '</span></td>' +
            '<td class="mono">' + fmtPrice(s.symbol, s.entry) + '</td><td class="mono sl">' + fmtPrice(s.symbol, s.sl) + moved + '</td><td class="mono tp">' + fmtPrice(s.symbol, s.tp) + '</td>' +
            '<td><span class="tq-status st-' + esc(s.status) + '">' + esc(s.status === 'BE' ? 'BREAK EVEN' : s.status) + '</span></td><td>' + pipsCell(s) + '</td></tr>' +
            (open ? '<tr class="tq-detail-row"><td colspan="9">' + detailHtml(s) + '</td></tr>' : '');
        }).join('') + '</tbody></table></div>';
    }
    $('tq-signals').addEventListener('click', function (e) {
      var b = e.target.closest('[data-view]');
      if (!b) {
        var row = e.target.closest('[data-row]'); if (!row) return;
        var id = row.getAttribute('data-row'); state.open[id] = !state.open[id]; renderSignals(); return;
      }
      var s = state.signals.filter(function (x) { return x.signalId === b.getAttribute('data-view'); })[0]; if (!s) return;
      state.symbol = s.symbol;
      if (SYMBOLS.indexOf(state.symbol) < 0) { SYMBOLS.push(state.symbol); fillSelect('tq-symbol', SYMBOLS, state.symbol); }
      $('tq-symbol').value = state.symbol; persist();
      if (state.view === 'tq' && tq) {
        var t0 = Math.floor(new Date(s.createdAt).getTime() / 1000);
        tq.setSignals(tqSignals());
        tq.loadSymbol(state.symbol, state.tf).then(function () { tq.focusTime(t0); }).catch(function () { /* keep current chart */ });
      } else renderChart();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    function loadSignals() {
      var q = '/api/signals?' + (state.limit ? 'days=3650&limit=' + state.limit : 'days=7&limit=300') + '&indicators=' + encodeURIComponent((state.selected || []).join(','));
      return getJson(q).then(function (d) { state.signals = d.signals || []; state.loaded = true; state.error = false; })
        .catch(function () { state.error = true; })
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

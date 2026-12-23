/* tq-chart.js – Tradoquent Chart (new). Uses TradingView's open-source Lightweight Charts (Apache-2.0) and adds:
   drawing tools (trend line, horizontal line, rectangle, fib retracement, text) saved in the visitor's browser,
   chart indicators, and automatic drawing of Tradoquent signals. No login, no approval, no paid plan needed. */
(function (global) {
  'use strict';
  var TF_SEC = { '1': 60, '5': 300, '15': 900, '30': 1800, '60': 3600, '240': 14400, 'D': 86400 };
  var FIB = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
  var STORE = 'tq_draw_v1:';
  var HIT = 7;
  var UP = '#16a34a', DOWN = '#dc2626';

  function decimals(sym) { return /JPY/.test(sym) ? 3 : /XAU|XAG/.test(sym) ? 2 : 5; }
  function themeColors(t) {
    return t === 'light'
      ? { bg: '#ffffff', text: '#131722', grid: '#eceff3', line: '#d6dae0', label: '#131722', labelBg: 'rgba(255,255,255,.85)' }
      : { bg: '#131722', text: '#d1d4dc', grid: 'rgba(42,46,57,.7)', line: '#2a2e39', label: '#e6ebf2', labelBg: 'rgba(19,23,34,.85)' };
  }
  function uid() { return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function dseg(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy;
    var t = l2 ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l2)) : 0;
    var cx = x1 + t * dx, cy = y1 + t * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }

  /* ---------- indicator maths (inputs: array of candles) ---------- */
  function toLine(c, arr) { var o = []; for (var i = 0; i < c.length; i++) if (arr[i] != null && isFinite(arr[i])) o.push({ time: c[i].time, value: arr[i] }); return o; }
  function smaArr(c, n) { var o = [], s = 0; for (var i = 0; i < c.length; i++) { s += c[i].close; if (i >= n) s -= c[i - n].close; o.push(i >= n - 1 ? s / n : null); } return o; }
  function emaArr(c, n) {
    var o = [], k = 2 / (n + 1), e = null, s = 0;
    for (var i = 0; i < c.length; i++) {
      if (i < n - 1) { s += c[i].close; o.push(null); continue; }
      if (i === n - 1) { s += c[i].close; e = s / n; o.push(e); continue; }
      e = c[i].close * k + e * (1 - k); o.push(e);
    }
    return o;
  }
  function bbArr(c, n, m) {
    var mid = smaArr(c, n), up = [], lo = [];
    for (var i = 0; i < c.length; i++) {
      if (mid[i] == null) { up.push(null); lo.push(null); continue; }
      var v = 0; for (var j = i - n + 1; j <= i; j++) v += Math.pow(c[j].close - mid[i], 2);
      var sd = Math.sqrt(v / n); up.push(mid[i] + m * sd); lo.push(mid[i] - m * sd);
    }
    return { mid: mid, up: up, lo: lo };
  }
  function rsiArr(c, n) {
    var o = [], g = 0, l = 0;
    for (var i = 0; i < c.length; i++) {
      if (i === 0) { o.push(null); continue; }
      var d = c[i].close - c[i - 1].close, ga = d > 0 ? d : 0, lo = d < 0 ? -d : 0;
      if (i <= n) { g += ga; l += lo; if (i === n) { g /= n; l /= n; o.push(l === 0 ? 100 : 100 - 100 / (1 + g / l)); } else o.push(null); }
      else { g = (g * (n - 1) + ga) / n; l = (l * (n - 1) + lo) / n; o.push(l === 0 ? 100 : 100 - 100 / (1 + g / l)); }
    }
    return o;
  }

  function create(container, opts) {
    var LC = global.LightweightCharts;
    if (!LC) throw new Error('Chart library is not loaded.');
    opts = opts || {};
    var apiBase = opts.apiBase || '';
    var theme = opts.theme || 'dark';
    var colors = themeColors(theme);

    var state = {
      symbol: 'XAUUSD', tf: '15', tfSec: 900, candles: [], times: [], shapes: [], sigShapes: [], signals: [],
      selectedId: null, tool: 'cursor', pending: null, color: '#3b82f6', drag: null, hoverShape: false,
      ind: {}, indSeries: {}, destroyed: false, version: 0
    };

    container.style.position = container.style.position || 'absolute';
    var chart = LC.createChart(container, {
      width: Math.max(50, container.clientWidth), height: Math.max(50, container.clientHeight),
      layout: { background: { type: LC.ColorType.Solid, color: colors.bg }, textColor: colors.text, fontFamily: "'IBM Plex Sans', system-ui, sans-serif" },
      grid: { vertLines: { color: colors.grid }, horzLines: { color: colors.grid } },
      crosshair: { mode: LC.CrosshairMode.Normal },
      rightPriceScale: { borderColor: colors.line, scaleMargins: { top: 0.08, bottom: 0.05 } },
      timeScale: { borderColor: colors.line, timeVisible: true, secondsVisible: false, rightOffset: 12 }
    });
    var series = chart.addCandlestickSeries({ upColor: UP, downColor: DOWN, borderVisible: false, wickUpColor: UP, wickDownColor: DOWN });
    var ts = chart.timeScale();

    var cv = document.createElement('canvas');
    cv.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:3';
    container.appendChild(cv);
    var ctx = cv.getContext('2d');
    var cssW = 0, cssH = 0, dpr = 1;

    function size() {
      var w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      dpr = global.devicePixelRatio || 1;
      if (w !== cssW || h !== cssH) {
        cssW = w; cssH = h;
        chart.resize(w, h);
        cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
        cv.style.width = w + 'px'; cv.style.height = h + 'px';
        state.version++;
      }
    }
    var ro = null;
    if (global.ResizeObserver) { ro = new global.ResizeObserver(size); ro.observe(container); }
    global.addEventListener('resize', size);
    size();

    /* ---------- coordinate helpers (time <-> pixels through bar index) ---------- */
    function timeToLogical(t) {
      var a = state.times, n = a.length; if (!n) return null;
      var step = state.tfSec;
      if (t <= a[0]) return (t - a[0]) / step;
      if (t >= a[n - 1]) return (n - 1) + (t - a[n - 1]) / step;
      var lo = 0, hi = n - 1;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (a[m] <= t) lo = m; else hi = m; }
      return lo + (t - a[lo]) / (a[lo + 1] - a[lo]);
    }
    function logicalToTime(l) {
      var a = state.times, n = a.length; if (!n) return null;
      if (l <= 0) return a[0] + l * state.tfSec;
      if (l >= n - 1) return a[n - 1] + (l - (n - 1)) * state.tfSec;
      var i = Math.floor(l);
      return a[i] + (l - i) * (a[i + 1] - a[i]);
    }
    function xOf(t) { var l = timeToLogical(t); return l == null ? null : ts.logicalToCoordinate(l); }
    function yOf(p) { return series.priceToCoordinate(p); }
    function tOfX(x) { var l = ts.coordinateToLogical(x); return l == null ? null : logicalToTime(l); }
    function pOfY(y) { return series.coordinateToPrice(y); }
    function plotW() { var w = ts.width ? ts.width() : cssW - 60; return w > 0 ? w : cssW - 60; }
    function plotH() { var h = ts.height ? ts.height() : 28; return cssH - (h > 0 ? h : 28); }
    function pxPts(s) {
      var out = [];
      for (var i = 0; i < s.pts.length; i++) {
        var x = xOf(s.pts[i].t), y = yOf(s.pts[i].p);
        if (x == null || y == null) return null;
        out.push({ x: x, y: y });
      }
      return out;
    }
    function fmtP(p) { return Number(p).toFixed(decimals(state.symbol)); }

    /* ---------- persistence ---------- */
    function save() { try { localStorage.setItem(STORE + state.symbol, JSON.stringify(state.shapes)); } catch (e) { /* storage full/blocked */ } }
    function load() {
      try { var v = JSON.parse(localStorage.getItem(STORE + state.symbol)); state.shapes = Array.isArray(v) ? v.filter(function (s) { return s && s.type && Array.isArray(s.pts); }) : []; }
      catch (e) { state.shapes = []; }
      state.selectedId = null; state.pending = null;
    }

    /* ---------- rendering ---------- */
    function label(text, x, y, align) {
      ctx.font = '11px "IBM Plex Mono", monospace';
      var w = ctx.measureText(text).width + 8;
      var bx = align === 'right' ? x - w : x;
      ctx.fillStyle = colors.labelBg; ctx.fillRect(bx, y - 8, w, 16);
      ctx.fillStyle = colors.label; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(text, bx + 4, y);
    }
    function handle(x, y, c) { ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = c; ctx.stroke(); }
    function drawShape(s, sel, W, H) {
      var P = pxPts(s); if (!P) return;
      ctx.save();
      ctx.strokeStyle = s.color; ctx.fillStyle = s.color; ctx.lineWidth = s.width || 2; ctx.setLineDash(s.dash ? [6, 4] : []);
      if (s.type === 'trend' || s.type === 'sline') {
        ctx.beginPath(); ctx.moveTo(P[0].x, P[0].y); ctx.lineTo(P[1].x, P[1].y); ctx.stroke();
        if (s.text) label(s.text, Math.max(P[0].x, P[1].x), P[1].y, 'right');
      } else if (s.type === 'hline') {
        ctx.beginPath(); ctx.moveTo(0, P[0].y); ctx.lineTo(W, P[0].y); ctx.stroke();
        label(fmtP(s.pts[0].p), W - 2, P[0].y, 'right');
      } else if (s.type === 'rect' || s.type === 'zone') {
        var x = Math.min(P[0].x, P[1].x), y = Math.min(P[0].y, P[1].y), w = Math.abs(P[1].x - P[0].x), h = Math.abs(P[1].y - P[0].y);
        ctx.globalAlpha = s.type === 'zone' ? (s.alpha || 0.16) : 0.14; ctx.fillRect(x, y, w, h);
        ctx.globalAlpha = 1; if (s.type === 'rect') ctx.strokeRect(x, y, w, h);
        if (s.text) label(s.text, x + 2, y + 10, 'left');
      } else if (s.type === 'fib') {
        var xa = Math.min(P[0].x, P[1].x), xb = Math.max(P[0].x, P[1].x);
        ctx.lineWidth = 1;
        FIB.forEach(function (lv) {
          var p = s.pts[0].p + (s.pts[1].p - s.pts[0].p) * lv, y2 = yOf(p); if (y2 == null) return;
          ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.moveTo(xa, y2); ctx.lineTo(xb, y2); ctx.stroke();
          ctx.globalAlpha = 1; label(lv + '  ' + fmtP(p), xb, y2 - 9, 'right');
        });
        ctx.setLineDash([3, 4]); ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(P[0].x, P[0].y); ctx.lineTo(P[1].x, P[1].y); ctx.stroke(); ctx.globalAlpha = 1;
      } else if (s.type === 'text') {
        ctx.font = '13px "IBM Plex Sans", sans-serif'; ctx.textBaseline = 'top'; ctx.textAlign = 'left'; ctx.fillText(s.text || '', P[0].x, P[0].y);
      }
      ctx.restore();
      if (sel) {
        P.forEach(function (q) { handle(q.x, q.y, s.color); });
      }
    }
    function render() {
      if (state.destroyed || !cssW) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cssW, cssH);
      var W = plotW(), H = plotH();
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
      state.sigShapes.forEach(function (s) { drawShape(s, false, W, H); });
      state.shapes.forEach(function (s) { drawShape(s, s.id === state.selectedId, W, H); });
      if (state.pending) drawShape(state.pending, false, W, H);
      ctx.restore();
    }
    var lastSig = '';
    function frame() {
      if (state.destroyed) return;
      var sig = [cssW, cssH, state.version, ts.logicalToCoordinate(0), ts.logicalToCoordinate(100), series.priceToCoordinate(1), series.priceToCoordinate(2), state.times.length].join('|');
      if (sig !== lastSig) { lastSig = sig; render(); }
      raf = global.requestAnimationFrame(frame);
    }
    var raf = global.requestAnimationFrame(frame);
    function touch() { state.version++; }

    /* ---------- pointer interaction ---------- */
    function local(e) { var r = container.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function inPlot(pt) { return pt.x >= 0 && pt.y >= 0 && pt.x <= plotW() && pt.y <= plotH(); }
    function textBox(s, P) { ctx.font = '13px "IBM Plex Sans", sans-serif'; return { x: P[0].x, y: P[0].y, w: ctx.measureText(s.text || '').width, h: 16 }; }
    function bodyHit(s, P, x, y) {
      if (s.type === 'trend') return dseg(x, y, P[0].x, P[0].y, P[1].x, P[1].y) <= HIT;
      if (s.type === 'hline') return Math.abs(y - P[0].y) <= HIT;
      if (s.type === 'rect') {
        var x1 = Math.min(P[0].x, P[1].x), x2 = Math.max(P[0].x, P[1].x), y1 = Math.min(P[0].y, P[1].y), y2 = Math.max(P[0].y, P[1].y);
        return (dseg(x, y, x1, y1, x2, y1) <= HIT || dseg(x, y, x2, y1, x2, y2) <= HIT || dseg(x, y, x2, y2, x1, y2) <= HIT || dseg(x, y, x1, y2, x1, y1) <= HIT);
      }
      if (s.type === 'fib') {
        var xa = Math.min(P[0].x, P[1].x), xb = Math.max(P[0].x, P[1].x);
        if (x < xa - HIT || x > xb + HIT) return false;
        for (var i = 0; i < FIB.length; i++) { var yy = yOf(s.pts[0].p + (s.pts[1].p - s.pts[0].p) * FIB[i]); if (yy != null && Math.abs(y - yy) <= HIT) return true; }
        return false;
      }
      if (s.type === 'text') { var b = textBox(s, P); return x >= b.x - 3 && x <= b.x + b.w + 3 && y >= b.y - 3 && y <= b.y + b.h + 3; }
      return false;
    }
    function hitTest(x, y) {
      for (var i = state.shapes.length - 1; i >= 0; i--) {
        var s = state.shapes[i], P = pxPts(s); if (!P) continue;
        if (s.id === state.selectedId && s.type !== 'hline' && s.type !== 'text') {
          for (var k = 0; k < P.length; k++) if (Math.hypot(x - P[k].x, y - P[k].y) <= HIT + 3) return { s: s, handle: k };
        }
        if (bodyHit(s, P, x, y)) return { s: s, handle: -1 };
      }
      return null;
    }
    function setClass(name, on) { container.classList[on ? 'add' : 'remove'](name); }
    function emitTool() { if (opts.onTool) opts.onTool(state.tool); setClass('tq-tool-active', state.tool !== 'cursor'); }
    function lockChart(lock) { chart.applyOptions({ handleScroll: !lock, handleScale: !lock }); }
    function ptAt(pt) { var t = tOfX(pt.x), p = pOfY(pt.y); return (t == null || p == null) ? null : { t: t, p: p }; }
    function finishPending(pt) {
      var s = state.pending; state.pending = null;
      var q = ptAt(pt); if (!q) { touch(); return; }
      s.pts[1] = q;
      var P = pxPts(s);
      if (P && Math.hypot(P[1].x - P[0].x, P[1].y - P[0].y) < 4) { touch(); return; }
      state.shapes.push(s); state.selectedId = s.id; save();
      state.tool = 'cursor'; emitTool(); lockChart(false); touch();
    }

    function onDown(e) {
      if (e.button != null && e.button !== 0) return;
      var pt = local(e); if (!inPlot(pt)) return;
      var swallow = function () { e.preventDefault(); e.stopPropagation(); };
      if (state.tool !== 'cursor') {
        swallow(); lockChart(true);
        var q = ptAt(pt); if (!q) return;
        if (state.tool === 'hline') {
          state.shapes.push({ id: uid(), type: 'hline', pts: [q], color: state.color }); state.selectedId = state.shapes[state.shapes.length - 1].id;
          save(); state.tool = 'cursor'; emitTool(); lockChart(false); touch(); return;
        }
        if (state.tool === 'text') {
          var txt = global.prompt('Text to place on the chart:'); lockChart(false);
          if (txt && txt.trim()) { state.shapes.push({ id: uid(), type: 'text', pts: [q], color: state.color, text: txt.trim().slice(0, 80) }); state.selectedId = state.shapes[state.shapes.length - 1].id; save(); }
          state.tool = 'cursor'; emitTool(); touch(); return;
        }
        if (state.pending) { finishPending(pt); return; }            // second click
        state.pending = { id: uid(), type: state.tool, pts: [q, q], color: state.color };
        state.drag = { kind: 'draw', x: pt.x, y: pt.y, id: e.pointerId };
        try { container.setPointerCapture(e.pointerId); } catch (err) { /* not supported */ }
        touch(); return;
      }
      var h = hitTest(pt.x, pt.y);
      if (!h) { if (state.selectedId) { state.selectedId = null; touch(); } return; }
      swallow(); lockChart(true);
      state.selectedId = h.s.id;
      state.drag = { kind: h.handle >= 0 ? 'handle' : 'move', shape: h.s, handle: h.handle, x: pt.x, y: pt.y, orig: pxPts(h.s), moved: false };
      try { container.setPointerCapture(e.pointerId); } catch (err) { /* not supported */ }
      setClass('tq-dragging', true); touch();
    }
    function onMove(e) {
      var pt = local(e), d = state.drag;
      if (state.pending && state.tool !== 'cursor') {
        var q = ptAt(pt); if (q) { state.pending.pts[1] = q; touch(); }
        return;
      }
      if (d && (d.kind === 'move' || d.kind === 'handle')) {
        var dx = pt.x - d.x, dy = pt.y - d.y; if (Math.abs(dx) + Math.abs(dy) > 1) d.moved = true;
        var s = d.shape;
        if (d.kind === 'handle') {
          var q2 = ptAt({ x: d.orig[d.handle].x + dx, y: d.orig[d.handle].y + dy }); if (q2) s.pts[d.handle] = q2;
        } else {
          for (var i = 0; i < s.pts.length; i++) {
            var q3 = ptAt({ x: d.orig[i].x + (s.type === 'hline' ? 0 : dx), y: d.orig[i].y + dy });
            if (q3) s.pts[i] = q3;
          }
        }
        touch(); return;
      }
      if (state.tool === 'cursor') {
        var over = inPlot(pt) && !!hitTest(pt.x, pt.y);
        if (over !== state.hoverShape) { state.hoverShape = over; setClass('tq-hover-shape', over); }
      }
    }
    function onUp(e) {
      var d = state.drag; if (!d) return;
      var pt = local(e);
      try { container.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      state.drag = null; setClass('tq-dragging', false);
      if (d.kind === 'draw') {
        if (state.pending && Math.hypot(pt.x - d.x, pt.y - d.y) > 8) finishPending(pt);   // click-drag-release also works
        return;
      }
      lockChart(false);
      if (d.moved) save();
      touch();
    }
    function onKey(e) {
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (e.key === 'Escape') { state.pending = null; state.tool = 'cursor'; emitTool(); lockChart(false); touch(); }
      else if ((e.key === 'Delete' || e.key === 'Backspace') && state.selectedId) { api.deleteSelected(); e.preventDefault(); }
    }
    container.addEventListener('pointerdown', onDown, true);
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerup', onUp);
    container.addEventListener('pointercancel', onUp);
    document.addEventListener('keydown', onKey);

    /* ---------- data ---------- */
    function applyDecimals() {
      var d = decimals(state.symbol);
      series.applyOptions({ priceFormat: { type: 'price', precision: d, minMove: 1 / Math.pow(10, d) } });
    }
    function setCandles(list) {
      state.candles = list; state.times = list.map(function (c) { return c.time; });
      series.setData(list); refreshIndicators(); buildSignals(); touch();
    }
    function fetchCandles(count) {
      return global.fetch(apiBase + '/api/candles?symbol=' + encodeURIComponent(state.symbol) + '&tf=' + encodeURIComponent(state.tf) + '&count=' + count, { headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.success) throw new Error((d && d.message) || 'No candle data.');
          var seen = {}, out = [];
          d.candles.forEach(function (c) {
            var t = Math.floor(c.t / 1000); if (seen[t]) return; seen[t] = 1;
            out.push({ time: t, open: c.o, high: c.h, low: c.l, close: c.c, volume: c.v || 0 });
          });
          out.sort(function (a, b) { return a.time - b.time; });
          if (!out.length) throw new Error('No candles returned.');
          return out;
        });
    }
    var pollTimer = null;
    function poll() {
      if (global.document && global.document.hidden) return;
      var sym = state.symbol, tf = state.tf;
      fetchCandles(3).then(function (list) {
        if (sym !== state.symbol || tf !== state.tf || !state.candles.length) return;
        var changed = false;
        list.forEach(function (c) {
          var last = state.candles[state.candles.length - 1];
          if (c.time === last.time) { state.candles[state.candles.length - 1] = c; series.update(c); changed = true; }
          else if (c.time > last.time) { state.candles.push(c); state.times.push(c.time); series.update(c); changed = true; }
        });
        if (changed) { refreshIndicators(); touch(); }
      }).catch(function () { /* keep the chart as is until the next poll */ });
    }

    /* ---------- indicators ---------- */
    function dropSeries(key) { var s = state.indSeries[key]; if (s) { try { chart.removeSeries(s); } catch (e) { /* ignore */ } delete state.indSeries[key]; } }
    function ensureLine(key, color, extra) {
      if (!state.indSeries[key]) state.indSeries[key] = chart.addLineSeries(Object.assign({ color: color, lineWidth: 1, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false }, extra || {}));
      return state.indSeries[key];
    }
    function refreshIndicators() {
      var c = state.candles, I = state.ind;
      if (!c.length) return;
      if (I.sma) ensureLine('sma', '#f59e0b').setData(toLine(c, smaArr(c, 20))); else dropSeries('sma');
      if (I.ema50) ensureLine('ema50', '#3b82f6').setData(toLine(c, emaArr(c, 50))); else dropSeries('ema50');
      if (I.ema200) ensureLine('ema200', '#a855f7').setData(toLine(c, emaArr(c, 200))); else dropSeries('ema200');
      if (I.bb) { var b = bbArr(c, 20, 2); ensureLine('bbu', '#94a3b8').setData(toLine(c, b.up)); ensureLine('bbm', '#64748b').setData(toLine(c, b.mid)); ensureLine('bbl', '#94a3b8').setData(toLine(c, b.lo)); }
      else { dropSeries('bbu'); dropSeries('bbm'); dropSeries('bbl'); }
      if (I.rsi) {
        var r = ensureLine('rsi', '#8b5cf6', { priceScaleId: 'rsi', lineWidth: 1.5 });
        r.setData(toLine(c, rsiArr(c, 14)));
        if (!state.rsiLines) { state.rsiLines = [r.createPriceLine({ price: 70, color: '#64748b', lineWidth: 1, lineStyle: 2, axisLabelVisible: false }), r.createPriceLine({ price: 30, color: '#64748b', lineWidth: 1, lineStyle: 2, axisLabelVisible: false })]; }
      } else { dropSeries('rsi'); state.rsiLines = null; }
      var hasVol = c.some(function (x) { return x.volume > 0; });
      if (I.vol && hasVol) {
        if (!state.indSeries.vol) state.indSeries.vol = chart.addHistogramSeries({ priceScaleId: 'vol', priceFormat: { type: 'volume' }, priceLineVisible: false, lastValueVisible: false });
        state.indSeries.vol.setData(c.map(function (x) { return { time: x.time, value: x.volume, color: x.close >= x.open ? 'rgba(22,163,74,.45)' : 'rgba(220,38,38,.45)' }; }));
      } else dropSeries('vol');
      var rsiOn = !!I.rsi, volOn = !!(I.vol && hasVol);
      series.priceScale().applyOptions({ scaleMargins: { top: 0.08, bottom: rsiOn ? 0.32 : (volOn ? 0.16 : 0.05) } });
      if (state.indSeries.rsi) chart.priceScale('rsi').applyOptions({ scaleMargins: { top: 0.72, bottom: volOn ? 0.12 : 0.02 }, borderVisible: false });
      if (state.indSeries.vol) chart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.9, bottom: 0 }, borderVisible: false });
    }

    /* ---------- signals ---------- */
    function snap(t) {
      var a = state.times; if (!a.length) return t;
      var lo = 0, hi = a.length - 1; if (t >= a[hi]) return a[hi]; if (t <= a[0]) return a[0];
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (a[m] <= t) lo = m; else hi = m; }
      return a[lo];
    }
    function buildSignals() {
      var out = [], markers = [], now = Math.floor(Date.now() / 1000), step = state.tfSec;
      state.signals.filter(function (s) { return s.symbol === state.symbol; }).slice(0, 15).forEach(function (s) {
        var t0 = Math.floor(new Date(s.createdAt).getTime() / 1000); if (!isFinite(t0)) return;
        var t1 = s.closedAt ? Math.floor(new Date(s.closedAt).getTime() / 1000) : now + step * 40;
        if (t1 <= t0) t1 = t0 + step * 10;
        var buy = String(s.side).toUpperCase() === 'BUY';
        function z(a, b, c) { out.push({ id: 'z' + out.length, type: 'zone', locked: true, color: c, pts: [{ t: t0, p: a }, { t: t1, p: b }] }); }
        function l(p, c, text) { out.push({ id: 'l' + out.length, type: 'sline', locked: true, color: c, width: 1, text: text, pts: [{ t: t0, p: p }, { t: t1, p: p }] }); }
        z(s.entry, s.tp, UP); z(s.entry, s.sl, DOWN);
        l(s.entry, '#3b82f6', (buy ? 'BUY ' : 'SELL ') + fmtP(s.entry)); l(s.sl, DOWN, 'SL ' + fmtP(s.sl)); l(s.tp, UP, 'TP ' + fmtP(s.tp));
        (s.drawings || []).forEach(function (d) {
          var pts = [{ t: Math.floor(d.t1 / 1000), p: d.p1 }, { t: Math.floor(d.t2 / 1000), p: d.p2 }], col = d.c || '#3b82f6';
          if (d.k === 'line') out.push({ id: 'd' + out.length, type: 'sline', locked: true, color: col, width: 2, text: d.l || '', pts: pts });
          else out.push({ id: 'd' + out.length, type: 'zone', locked: true, color: col, alpha: 0.22, text: d.l || '', pts: pts });
        });
        markers.push({ time: snap(t0), position: buy ? 'belowBar' : 'aboveBar', color: buy ? UP : DOWN, shape: buy ? 'arrowUp' : 'arrowDown', text: buy ? 'BUY' : 'SELL' });
      });
      state.sigShapes = out;
      markers.sort(function (a, b) { return a.time - b.time; });
      try { series.setMarkers(markers); } catch (e) { /* markers need data */ }
    }

    /* ---------- public API ---------- */
    var api = {
      loadSymbol: function (symbol, tf) {
        state.symbol = symbol; state.tf = String(tf); state.tfSec = TF_SEC[state.tf] || 900;
        applyDecimals(); load(); touch();
        return fetchCandles(2000).then(function (list) {
          if (state.destroyed) return;
          setCandles(list);
          var n = list.length;
          ts.setVisibleLogicalRange({ from: Math.max(0, n - 140), to: n + 12 });
          if (!pollTimer) pollTimer = setInterval(poll, 3000);
        });
      },
      setTheme: function (t) {
        theme = t; colors = themeColors(t);
        chart.applyOptions({
          layout: { background: { type: LC.ColorType.Solid, color: colors.bg }, textColor: colors.text },
          grid: { vertLines: { color: colors.grid }, horzLines: { color: colors.grid } },
          rightPriceScale: { borderColor: colors.line }, timeScale: { borderColor: colors.line }
        });
        touch();
      },
      setIndicators: function (map) { state.ind = Object.assign({}, map); refreshIndicators(); touch(); },
      setSignals: function (list) { state.signals = list || []; buildSignals(); touch(); },
      setTool: function (tool) {
        state.tool = tool || 'cursor'; state.pending = null; state.drag = null; lockChart(false);
        if (state.tool !== 'cursor') state.selectedId = null;
        emitTool(); touch();
      },
      setColor: function (c) {
        state.color = c;
        var s = state.shapes.filter(function (x) { return x.id === state.selectedId; })[0];
        if (s) { s.color = c; save(); touch(); }
      },
      deleteSelected: function () {
        if (!state.selectedId) return false;
        state.shapes = state.shapes.filter(function (s) { return s.id !== state.selectedId; });
        state.selectedId = null; save(); touch(); return true;
      },
      clearAll: function () { state.shapes = []; state.selectedId = null; state.pending = null; save(); touch(); },
      focusTime: function (sec) {
        var l = timeToLogical(sec); if (l == null) return;
        ts.setVisibleLogicalRange({ from: l - 40, to: l + 70 });
      },
      getShapes: function () { return state.shapes.slice(); },
      _debug: function () { return state; },
      getTool: function () { return state.tool; },
      resize: size,
      destroy: function () {
        state.destroyed = true; global.cancelAnimationFrame(raf); clearInterval(pollTimer);
        if (ro) ro.disconnect(); global.removeEventListener('resize', size);
        container.removeEventListener('pointerdown', onDown, true); container.removeEventListener('pointermove', onMove);
        container.removeEventListener('pointerup', onUp); container.removeEventListener('pointercancel', onUp);
        document.removeEventListener('keydown', onKey);
        container.classList.remove('tq-tool-active', 'tq-hover-shape', 'tq-dragging');
        try { chart.remove(); } catch (e) { /* ignore */ }
        if (cv.parentNode) cv.parentNode.removeChild(cv);
      }
    };
    return api;
  }

  global.TqChart = { create: create };
})(typeof window !== 'undefined' ? window : globalThis);

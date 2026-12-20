/* tq-datafeed.js (NEW) – feeds candles from YOUR Lambda (/api/candles) into the TradingView Charting Library. */
(function () {
  'use strict';
  var SYMBOLS = ['XAUUSD', 'XAGUSD', 'EURUSD', 'GBPUSD', 'USDJPY', 'GBPJPY', 'AUDUSD', 'USDCAD', 'USDCHF'];
  var RES = ['1', '5', '15', '30', '60', '240', '1D'];
  function dec(sym) { return /JPY/.test(sym) ? 3 : /XAU|XAG/.test(sym) ? 2 : 5; }
  function toTf(res) { return (res === '1D' || res === 'D') ? 'D' : String(res); }

  window.TqDatafeed = function (apiBase) {
    var timers = {};
    function get(path) { return fetch(apiBase + path, { headers: { Accept: 'application/json' } }).then(function (r) { return r.json(); }); }
    function bar(c) { return { time: c.t, open: c.o, high: c.h, low: c.l, close: c.c, volume: c.v }; }
    return {
      onReady: function (cb) {
        setTimeout(function () { cb({ supported_resolutions: RES, supports_marks: false, supports_timescale_marks: false, supports_time: false }); }, 0);
      },
      searchSymbols: function (input, exchange, type, onResult) {
        var q = String(input || '').toUpperCase();
        onResult(SYMBOLS.filter(function (s) { return s.indexOf(q) > -1; }).map(function (s) {
          return { symbol: s, full_name: s, description: s, exchange: 'Tradoquent', ticker: s, type: 'forex' };
        }));
      },
      resolveSymbol: function (name, onResolve, onError) {
        var sym = String(name).split(':').pop().toUpperCase();
        if (SYMBOLS.indexOf(sym) < 0) { onError('unknown_symbol'); return; }
        setTimeout(function () {
          onResolve({
            name: sym, ticker: sym, full_name: sym, description: sym, type: /^XA/.test(sym) ? 'commodity' : 'forex',
            session: '24x7', timezone: 'Etc/UTC', exchange: 'Tradoquent', listed_exchange: 'Tradoquent', format: 'price',
            pricescale: Math.pow(10, dec(sym)), minmov: 1, has_intraday: true, has_daily: true, has_weekly_and_monthly: false,
            supported_resolutions: RES, volume_precision: 0, data_status: 'streaming'
          });
        }, 0);
      },
      getBars: function (si, resolution, periodParams, onResult, onError) {
        var count = Math.min(5000, Math.max(periodParams.countBack || 300, 300));
        get('/api/candles?symbol=' + si.ticker + '&tf=' + toTf(resolution) + '&to=' + periodParams.to + '&count=' + count)
          .then(function (d) {
            if (!d.success) throw new Error(d.message || 'candles failed');
            var bars = d.candles.filter(function (c) { return c.t / 1000 < periodParams.to; }).map(bar);
            onResult(bars, { noData: bars.length === 0 });
          }).catch(function (e) { onError(String(e.message || e)); });
      },
      subscribeBars: function (si, resolution, onTick, uid) {
        timers[uid] = setInterval(function () {
          get('/api/candles?symbol=' + si.ticker + '&tf=' + toTf(resolution) + '&count=2').then(function (d) {
            if (d.success) d.candles.forEach(function (c) { onTick(bar(c)); });
          }).catch(function () { /* ignore a failed poll */ });
        }, 10000);
      },
      unsubscribeBars: function (uid) { clearInterval(timers[uid]); delete timers[uid]; }
    };
  };
})();

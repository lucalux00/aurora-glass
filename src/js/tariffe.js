/* ============================================================================
   AURORA GLASS — tariffe a fasce orarie e prezzo da un sensore (3.10.0)
   Qui ci sono solo i conti, senza pagina e senza Home Assistant: si provano da soli con tools/check_tariffe.mjs.

   Una tariffa è scritta così (devices.tariff nell'integrazione, entities.energy.tariff nella scheda a mano):
     { f1: 0.29, f23: 0.26 }            due fasce
     { f1: 0.29, f2: 0.27, f3: 0.24 }   tre fasce
     { entity: "sensor.prezzo" }        il prezzo di adesso lo dice un sensore
   Senza tariffa la sezione Energia resta quella di sempre: kWh × prezzo unico.

   Fasce, uguali per tutti i contratti (ARERA, https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/fasce-orarie):
     F1   lunedì-venerdì 8-19
     F2   lunedì-venerdì 7-8 e 19-23, sabato 7-23
     F3   lunedì-sabato 23-7, domeniche e festivi tutto il giorno
     F23  F2 e F3 insieme
   ========================================================================== */
(function (g) {
  "use strict";

  /* Festivi che contano per le fasce: l'elenco dell'ARERA (testo integrato della vendita, tabella delle fasce orarie), più il
     lunedì di Pasqua. Il 4 ottobre, festa nazionale dal 2026, in quell'elenco non c'è: per le fasce è un giorno come gli altri. */
  var HOLIDAYS = ["1-1", "1-6", "4-25", "5-1", "6-2", "8-15", "11-1", "12-8", "12-25", "12-26"];
  var easterMon = {};
  function easterMonday(y) {
    if (easterMon[y]) return easterMon[y];
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), h = (19 * a + b - d - Math.floor((b - f + 1) / 3) + 15) % 30;
    var l = (32 + 2 * e + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    var x = new Date(y, Math.floor(n / 31) - 1, n % 31 + 2);   /* Pasqua + 1 */
    return (easterMon[y] = (x.getMonth() + 1) + "-" + x.getDate());
  }
  function holiday(d) { var k = (d.getMonth() + 1) + "-" + d.getDate(); return HOLIDAYS.indexOf(k) > -1 || easterMonday(d.getFullYear()) === k; }
  /* fascia di un momento (ora locale): 0 = F1, 1 = F2, 2 = F3 */
  function band(ts) {
    var d = new Date(ts), h = d.getHours(), w = d.getDay();
    if (h < 7 || h >= 23 || w === 0 || holiday(d)) return 2;
    return w < 6 && h >= 8 && h < 19 ? 0 : 1;
  }

  /* tariffa scritta nella configurazione → { bands: [{ id, p, c }], of } oppure { entity }; null se manca o è incompleta.
     of: per ogni fascia ARERA la voce della tariffa che la paga; c: colore (F23 usa quello di F3) */
  function from(x) {
    if (!x || typeof x !== "object") return null;
    if (x.entity) return { entity: String(x.entity) };
    var p = {}; ["f1", "f2", "f3", "f23"].forEach(function (k) { var v = parseFloat(x[k]); p[k] = v > 0 ? v : 0; });
    if (p.f1 && p.f2 && p.f3) return { bands: [{ id: "F1", p: p.f1, c: 1 }, { id: "F2", p: p.f2, c: 2 }, { id: "F3", p: p.f3, c: 3 }], of: [0, 1, 2] };
    if (p.f1 && p.f23) return { bands: [{ id: "F1", p: p.f1, c: 1 }, { id: "F23", p: p.f23, c: 3 }], of: [0, 1, 1] };
    return null;
  }
  /* voce della tariffa in un momento, e quando cambia (al massimo tra 5 giorni: ponti e festivi in fila) */
  function at(t, ts) { return t.of[band(ts)]; }
  function next(t, ts) {
    var i = at(t, ts), h = new Date(ts); h.setMinutes(0, 0, 0);
    for (var k = 1; k <= 120; k++) { var x = h.getTime() + k * 3600e3; if (at(t, x) !== i) return { i: at(t, x), at: x }; }
    return null;
  }

  /* unità di un sensore di prezzo: è un prezzo dell'energia? e per quanto va moltiplicato per averlo al kWh nella valuta intera? */
  function isPrice(u) { return /\/\s*[km]wh\s*$/i.test(String(u || "")); }
  function unit(u) {
    u = String(u || "");
    if (/\/\s*mwh\s*$/i.test(u)) return 0.001;
    if (/^\s*(ct|cts|cent|cents|c€|€c|eurocent|¢|c|p|øre|öre|ore)\s*\/\s*kwh\s*$/i.test(u)) return 0.01;
    return 1;
  }

  /* consumi di un periodo. k: kWh per fascia ARERA · c: costo delle ore di cui si conosce il prezzo · e: kWh senza prezzo registrato */
  function bucket() { return { k: [0, 0, 0], c: 0, e: 0 }; }
  function put(o, ts, kwh, p) { o.k[band(ts)] += kwh; if (typeof p === "number") o.c += kwh * p; else o.e += kwh; }
  function merge(o, x) { x.k.forEach(function (v, i) { o.k[i] += v; }); o.c += x.c; o.e += x.e; return o; }
  function total(o) { return o.k[0] + o.k[1] + o.k[2]; }
  /* kWh per voce della tariffa: [F1, F23] o [F1, F2, F3] */
  function split(t, o) { var r = t.bands.map(function () { return 0; }); o.k.forEach(function (v, i) { r[t.of[i]] += v; }); return r; }
  /* prezzo medio pagato in un periodo; now = prezzo di adesso (vale per le ore senza prezzo registrato). null = non si sa */
  function avg(t, o, now) {
    if (!o) return null;
    var tot = total(o);
    if (!(tot > 0)) return now;
    if (!t.entity) return split(t, o).reduce(function (s, v, i) { return s + v * t.bands[i].p; }, 0) / tot;
    return o.e > 0 && now === null ? null : (o.c + o.e * (now || 0)) / tot;
  }
  /* con il prezzo da un sensore: buona parte delle ore non ha un prezzo registrato, quindi il costo è una stima */
  function guessed(t, o) { return !!(t.entity && o && o.e > total(o) * 0.02); }

  function two(n) { return (n < 10 ? "0" : "") + n; }
  function monthKey(d) { return d.getFullYear() + "-" + two(d.getMonth() + 1); }
  function dayKey(d) { return monthKey(d) + "-" + two(d.getDate()); }
  /* ore del contatore ({ start: ms, change: kWh }) divise per giorno e per mese; prices: { ms: prezzo } */
  function tally(rows, since, prices) {
    var out = { days: {}, months: {} };
    rows.forEach(function (r) {
      if (r.start < since || !(r.change > 0)) return;
      var d = new Date(r.start), p = prices ? prices[r.start] : undefined;
      [[out.days, dayKey(d)], [out.months, monthKey(d)]].forEach(function (x) { put(x[0][x[1]] || (x[0][x[1]] = bucket()), r.start, r.change, p); });
    });
    return out;
  }
  /* da quando leggere le ore: gli ultimi 14 giorni e i mesi che servono (da gennaio, e il mese scorso) che non sono già da parte.
     I mesi finiti non cambiano più: si leggono una volta sola */
  function since(now, kept) {
    var y = now.getFullYear(), m = now.getMonth(), cur = new Date(y, m, 1), d = new Date(y, Math.min(0, m - 1), 1), d14 = new Date(y, m, now.getDate() - 13);
    while (d < cur && kept[monthKey(d)]) d = new Date(d.getFullYear(), d.getMonth() + 1, 1);
    return d < d14 ? d : d14;
  }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function pack(o) { return o.k.concat([o.c, o.e]).map(r3); }
  function unpack(a) { return { k: [+a[0] || 0, +a[1] || 0, +a[2] || 0], c: +a[3] || 0, e: +a[4] || 0 }; }

  g.AuroraTariffe = { band: band, holiday: holiday, from: from, at: at, next: next, isPrice: isPrice, unit: unit, bucket: bucket, put: put, merge: merge, total: total, split: split,
    avg: avg, guessed: guessed, monthKey: monthKey, dayKey: dayKey, tally: tally, since: since, pack: pack, unpack: unpack };
})(typeof window !== "undefined" ? window : globalThis);

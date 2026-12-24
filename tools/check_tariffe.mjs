// Prova i conti delle tariffe a fasce (src/js/tariffe.js) senza browser e senza Home Assistant.
// Uso: node tools/check_tariffe.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

process.env.TZ = "Europe/Rome";   // le fasce sono in ora italiana: prima di creare qualunque data
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
vm.runInThisContext(fs.readFileSync(path.join(ROOT, "src", "js", "tariffe.js"), "utf8"), { filename: "tariffe.js" });
const TF = globalThis.AuroraTariffe;
const at = (y, m, d, h = 0, min = 0) => new Date(y, m - 1, d, h, min).getTime();
const F = (...a) => ["F1", "F2", "F3"][TF.band(at(...a))];
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, `${msg || ""} ${a} invece di ${b}`);
const test = (name, fn) => { fn(); console.log("ok  " + name); };

assert.equal(new Date(at(2026, 7, 1)).getTimezoneOffset(), -120, "il fuso di prova non è quello italiano");

test("confini delle fasce in una settimana normale", () => {
  // lunedì 14/12/2026
  for (const [h, f] of [[0, "F3"], [6, "F3"], [7, "F2"], [8, "F1"], [18, "F1"], [19, "F2"], [22, "F2"], [23, "F3"]]) assert.equal(F(2026, 12, 14, h), f, `lunedì alle ${h}`);
  assert.equal(F(2026, 12, 14, 7, 59), "F2"); assert.equal(F(2026, 12, 14, 18, 59), "F1"); assert.equal(F(2026, 12, 14, 22, 59), "F2");
  // sabato: mai F1; domenica: sempre F3
  for (let h = 0; h < 24; h++) {
    assert.equal(F(2026, 12, 19, h), h >= 7 && h < 23 ? "F2" : "F3", `sabato alle ${h}`);
    assert.equal(F(2026, 12, 20, h), "F3", `domenica alle ${h}`);
  }
});

test("festivi dell'elenco ARERA, lunedì di Pasqua compreso", () => {
  for (const [y, m, d] of [[2026, 1, 1], [2026, 1, 6], [2026, 5, 1], [2026, 6, 2], [2026, 12, 8], [2026, 12, 25], [2027, 11, 1]]) assert.equal(F(y, m, d, 11), "F3", `${d}/${m}/${y}`);
  // lunedì di Pasqua: 6/4/2026, 29/3/2027, 17/4/2028, 2/4/2029, 22/4/2030
  for (const [y, m, d] of [[2026, 4, 6], [2027, 3, 29], [2028, 4, 17], [2029, 4, 2], [2030, 4, 22]]) {
    assert.equal(F(y, m, d, 11), "F3", `lunedì di Pasqua ${y}`);
    assert.equal(F(y, m, d + 1, 11), "F1", `martedì dopo Pasqua ${y}`);
  }
  // il 4 ottobre è festa nazionale dal 2026 ma non è nell'elenco delle fasce: nel 2027 cade di lunedì
  assert.equal(F(2027, 10, 4, 11), "F1");
  // vigilie e patroni sono giorni normali
  assert.equal(F(2026, 12, 24, 11), "F1"); assert.equal(F(2026, 6, 24, 11), "F1");
});

test("ore dell'anno: ogni ora ha una fascia e i totali tornano", () => {
  const n = [0, 0, 0];
  for (let t = at(2026, 1, 1); t < at(2027, 1, 1); t += 3600e3) n[TF.band(t)]++;
  assert.equal(n[0] + n[1] + n[2], 8760);
  // conto indipendente, giorno per giorno: feriali × 11 ore F1; feriali × 5 + sabati × 16 ore F2; il resto F3
  const fest = new Set(["1-1", "1-6", "4-6", "4-25", "5-1", "6-2", "8-15", "11-1", "12-8", "12-25", "12-26"]);
  let fer = 0, sab = 0;
  for (let d = new Date(2026, 0, 1); d.getFullYear() === 2026; d.setDate(d.getDate() + 1)) {
    if (fest.has(`${d.getMonth() + 1}-${d.getDate()}`) || d.getDay() === 0) continue;
    if (d.getDay() === 6) sab++; else fer++;
  }
  assert.deepEqual(n, [fer * 11, fer * 5 + sab * 16, 8760 - fer * 16 - sab * 16]);
});

test("lettura della tariffa: tre fasce, due fasce, sensore, incompleta", () => {
  assert.deepEqual(TF.from({ f1: .29, f2: "0.27", f3: .24 }).bands.map((b) => [b.id, b.p]), [["F1", .29], ["F2", .27], ["F3", .24]]);
  assert.deepEqual(TF.from({ f1: .29, f23: .26 }).bands.map((b) => [b.id, b.p]), [["F1", .29], ["F23", .26]]);
  assert.deepEqual(TF.from({ entity: "sensor.prezzo" }), { entity: "sensor.prezzo" });
  for (const x of [null, undefined, "", 0.3, {}, { f1: .29 }, { f1: .29, f2: .27 }, { f1: 0, f23: .26 }, { f2: .2, f3: .2 }]) assert.equal(TF.from(x), null, JSON.stringify(x));
});

test("cambio di fascia: stesso giorno, fine settimana e festivi in fila", () => {
  const t3 = TF.from({ f1: .29, f2: .27, f3: .24 }), t2 = TF.from({ f1: .29, f23: .26 });
  assert.deepEqual(TF.next(t3, at(2026, 12, 14, 10, 20)), { i: 1, at: at(2026, 12, 14, 19) });
  assert.deepEqual(TF.next(t3, at(2026, 12, 14, 23, 5)), { i: 1, at: at(2026, 12, 15, 7) });
  assert.deepEqual(TF.next(t2, at(2026, 12, 18, 19)), { i: 0, at: at(2026, 12, 21, 8) }, "da venerdì sera a lunedì mattina");
  // Natale 2026: giovedì 24 alle 19 comincia F23 e finisce lunedì 28 alle 8
  assert.deepEqual(TF.next(t2, at(2026, 12, 24, 20)), { i: 0, at: at(2026, 12, 28, 8) });
});

test("unità dei sensori di prezzo", () => {
  for (const [u, k] of [["€/kWh", 1], ["EUR/kWh", 1], ["GBP/kWh", 1], ["€/MWh", .001], ["EUR/MWh", .001], ["ct/kWh", .01], ["c€/kWh", .01], ["p/kWh", .01], ["øre/kWh", .01], ["CHF/kWh", 1], ["CZK/kWh", 1]]) {
    assert.ok(TF.isPrice(u), u); assert.equal(TF.unit(u), k, u);
  }
  for (const u of ["kWh", "W", "€", "", null, "€/m³", "kWh/m²"]) assert.ok(!TF.isPrice(u), String(u));
});

const rows = (a, b, kwh) => { const r = []; for (let t = a; t < b; t += 3600e3) r.push({ start: t, change: typeof kwh === "function" ? kwh(t) : kwh }); return r; };

test("costo di un giorno a fasce uguale al conto fatto a mano", () => {
  const t3 = TF.from({ f1: .30, f2: .20, f3: .10 }), t2 = TF.from({ f1: .30, f23: .15 });
  const x = TF.tally(rows(at(2026, 12, 14), at(2026, 12, 15), 1), at(2026, 12, 14)), o = x.days["2026-12-14"];
  assert.deepEqual(o.k, [11, 5, 8]);
  near(TF.avg(t3, o, .30) * 24, 11 * .30 + 5 * .20 + 8 * .10);
  near(TF.avg(t2, o, .30) * 24, 11 * .30 + 13 * .15);
  assert.deepEqual(TF.split(t2, o), [11, 13]);
  // stesso prezzo in tutte le fasce = tariffa unica
  near(TF.avg(TF.from({ f1: .28, f2: .28, f3: .28 }), o, .28), .28);
  // periodo senza consumi: vale il prezzo di adesso; periodo sconosciuto: non si inventa niente
  assert.equal(TF.avg(t3, TF.bucket(), .30), .30); assert.equal(TF.avg(t3, null, .30), null);
});

test("cambio dell'ora: 23 e 25 ore, tutte nella fascia giusta", () => {
  const mar = TF.tally(rows(at(2026, 3, 29), at(2026, 3, 30), 1), 0).days["2026-03-29"], ott = TF.tally(rows(at(2026, 10, 25), at(2026, 10, 26), 1), 0).days["2026-10-25"];
  assert.deepEqual(mar.k, [0, 0, 23]); assert.deepEqual(ott.k, [0, 0, 25]);
});

test("mesi e giorni: la somma dei giorni è il mese, le ore prima dell'inizio non contano", () => {
  const all = rows(at(2026, 11, 30, 22), at(2026, 12, 24, 15), (t) => .2 + (new Date(t).getHours() % 5) / 10), x = TF.tally(all, at(2026, 12, 1));
  assert.ok(!x.months["2026-11"] && !x.days["2026-11-30"]);
  const sum = Object.values(x.days).reduce((o, d) => TF.merge(o, d), TF.bucket());
  near(TF.total(sum), TF.total(x.months["2026-12"])); assert.equal(Object.keys(x.days).length, 24);
  assert.equal(TF.tally([{ start: at(2026, 12, 1), change: null }, { start: at(2026, 12, 1, 1), change: 0 }], 0).days["2026-12-01"], undefined);
});

test("prezzo da un sensore: ore con il loro prezzo, le altre con quello di adesso", () => {
  const t = TF.from({ entity: "sensor.p" }), prices = { [at(2026, 12, 14, 0)]: .10, [at(2026, 12, 14, 1)]: -.02 };
  const o = TF.tally(rows(at(2026, 12, 14), at(2026, 12, 14, 4), 2), 0, prices).days["2026-12-14"];
  near(TF.avg(t, o, .25) * 8, 2 * .10 - 2 * .02 + 4 * .25);
  assert.ok(TF.guessed(t, o)); assert.equal(TF.avg(t, o, null), null, "sensore che non risponde");
  const full = TF.tally(rows(at(2026, 12, 14), at(2026, 12, 14, 2), 2), 0, prices).days["2026-12-14"];
  assert.ok(!TF.guessed(t, full)); near(TF.avg(t, full, null) * 4, 2 * .10 - 2 * .02);
});

test("letture già fatte: si riparte dal primo mese che manca", () => {
  const now = new Date(2026, 11, 24, 15), key = (y, m) => TF.monthKey(new Date(y, m - 1, 1)), kept = {};
  assert.equal(+TF.since(now, kept), at(2026, 1, 1));
  for (let m = 1; m <= 11; m++) kept[key(2026, m)] = 1;
  assert.equal(+TF.since(now, kept), at(2026, 12, 1));
  delete kept[key(2026, 7)]; assert.equal(+TF.since(now, kept), at(2026, 7, 1));
  // a inizio mese servono comunque gli ultimi 14 giorni; a gennaio serve anche dicembre
  kept[key(2026, 7)] = 1; assert.equal(+TF.since(new Date(2026, 11, 5, 9), kept), at(2026, 11, 22));
  assert.equal(+TF.since(new Date(2027, 0, 20), {}), at(2026, 12, 1));
  const o = { k: [1.23456, 2, 3], c: .4567, e: 0 }; assert.deepEqual(TF.unpack(TF.pack(o)), { k: [1.235, 2, 3], c: .457, e: 0 });
});

console.log("check_tariffe: conti delle fasce orarie a posto");

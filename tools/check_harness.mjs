// Banco di prova in Chrome senza finestra: errori JavaScript, scroll orizzontale a 390 e 1280 px, italiano e inglese,
// e i pulsanti delle funzioni nuove premuti davvero (regole del wiki dopo l'errore del 20/11/2026).
// Le pagine girano insieme (4 alla volta, 8 se il computer ha almeno 8 processori), ognuna in una sessione separata del
// browser: la memoria locale non si mescola.
// Prima: python tools/build.py (il banco usa dist/). Uso: node tools/check_harness.mjs [cartella per gli screenshot]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..");
const SHOTS = process.argv[2] || "";
const CHROME = process.env.CHROME_PATH || (process.platform === "win32" ? "C:/Program Files/Google/Chrome/Application/chrome.exe" : process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");
const PORT = 9300 + Math.floor(Math.random() * 500);
const fileUrl = (rel) => "file:///" + path.join(ROOT, rel).replace(/\\/g, "/").replace(/^\/+/, "");

if (!fs.existsSync(path.join(ROOT, "dist", "aurora-v3.js"))) {
  console.error("check_harness: manca dist/aurora-v3.js, lancia prima python tools/build.py");
  process.exit(2);
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "aurora-banco-"));
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--no-sandbox",
  "--allow-file-access-from-files", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0;
const pending = new Map();
const events = new Map();   // sessione → eventi della pagina
const send = (method, params = {}, sessionId) => new Promise((resolve) => {
  const msg = { id: ++id, method, params };
  if (sessionId) msg.sessionId = sessionId;
  pending.set(msg.id, resolve);
  ws.send(JSON.stringify(msg));
});
const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);

/* scenario nella pagina: irrigazione (avvio, valvola che non si chiude, non disponibile), Server senza dati, editor Server & UPS */
const SCENARIO = `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const c = window.PANEL.firstElementChild, r = c.shadowRoot || c;
  const zone = () => r.querySelector('.garden-card[data-zone-idx="0"]');
  const status = () => zone().querySelector('.g-status-txt').textContent.trim();
  const txt = (sel) => { const e = r.querySelector(sel); return e ? e.textContent.trim() : null; };
  if (!zone()) return { missing: 'zona 1 del giardino' };
  zone().querySelector('.g-valve-btn').click(); await sleep(500);
  const avvio = status();
  window.VALVE_STUCK = true; zone().querySelector('.g-valve-btn').click(); await sleep(500);
  const ferma = status(), avviso = txt('#toast-text');
  window.S['switch.irr_zone1'] = window.st('switch.irr_zone1', 'unavailable', { friendly_name: 'Irrigazione Prato' }); window.push(); await sleep(400);
  const nonDisp = status();
  window.S['sensor.srv_cpu'] = window.st('sensor.srv_cpu', 'unavailable', { unit_of_measurement: '%' });
  window.S['sensor.srv_temp'] = window.st('sensor.srv_temp', '104', { unit_of_measurement: '°F' }); window.push(); await sleep(400);
  const cpu = txt('#srv-cpu'), temp = txt('#srv-temp');
  // 3.9.0 · tapparelle: stato, tasti secondo le funzioni, comando vero a Home Assistant
  const row = (id) => [...r.querySelectorAll('.cv-row')].find((x) => x.querySelector('.cv-txt b').textContent.trim() === id);
  const cvSt = (id) => row(id) ? row(id).querySelector('.cv-st').textContent.trim() : null;
  const cvBtns = (id) => row(id) ? [...row(id).querySelectorAll('.cv-b')].filter((b) => !b.hidden).map((b) => b.dataset.a).join(',') : null;
  const cv = { righe: r.querySelectorAll('.cv-row').length, tapparella: cvSt('Living room shutter'), tenda: cvSt('Bedroom curtain'), garage: cvSt('Garage'), gruppo: cvSt('All covers'), barraGruppo: row('All covers') ? row('All covers').querySelector('.cv-bar').hidden : null,
    tastiTapparella: cvBtns('Living room shutter'), tastiTenda: cvBtns('Bedroom curtain') };
  if (row('Living room shutter')) { row('Living room shutter').querySelector('[data-a="close"]').click(); await sleep(500); }
  cv.dopoChiudi = cvSt('Living room shutter');
  cv.chiamata = (window.CALLS || []).some((c) => c[0] === 'cover' && c[1] === 'close_cover' && c[2].entity_id === 'cover.living_shutter');
  if (row('Bedroom curtain')) { row('Bedroom curtain').querySelector('[data-a="open"]').click(); await sleep(500); }
  cv.dopoApri = cvSt('Bedroom curtain');
  const edit = r.querySelector('[data-home]'); if (edit) edit.click(); await sleep(600);
  const tab = Array.from(r.querySelectorAll('#hb-tabs button')).find((b) => /Server/.test(b.textContent)); if (tab) tab.click(); await sleep(400);
  const editor = txt('#hb-body') || '';
  /* 3.10.1 · aggiornato ma non ancora riavviato: Home Assistant chiede la pagina con il nome della versione di prima */
  const prec = document.createElement('aurora-glass-panel-3-9-9'); prec.hass = window.PANEL.hass; prec.panel = window.PANEL.panel; document.body.appendChild(prec); await sleep(300);
  const pc = prec.firstElementChild, nonRiavviato = !!(pc && pc.shadowRoot && pc.shadowRoot.querySelector('.garden-card')); prec.remove();
  return { avvio, ferma, avviso, nonDisp, cpu, temp, sysmon: /System Monitor/.test(editor), editorAperto: !!tab, cv, nonRiavviato };
})()`;

const ATTESI = {
  it: { avvio: /^In irrigazione · \d/, ferma: /^Chiusura in corso…$/, avviso: /Chiusura in corso/, nonDisp: /^Non disponibile · da chiudere$/ },
  en: { avvio: /^Watering · \d/, ferma: /^Closing…$/, avviso: /Closing/, nonDisp: /^Unavailable · to be closed$/ },
};
const ATTESI_CV = {
  it: { righe: 4, tapparella: "Aperta · 60%", tenda: "Chiusa", garage: "Chiuso", gruppo: "Aperta", barraGruppo: true, tastiTapparella: "open,stop,close", tastiTenda: "open,close", dopoChiudi: "Chiusa", chiamata: true, dopoApri: "Aperta" },
  en: { righe: 4, tapparella: "Open · 60%", tenda: "Closed", garage: "Closed", gruppo: "Open", barraGruppo: true, tastiTapparella: "open,stop,close", tastiTenda: "open,close", dopoChiudi: "Closed", chiamata: true, dopoApri: "Open" },
};

/* attrezzi delle prove 3.10.0: la scheda rinasce dopo ogni salvataggio, quindi va cercata ogni volta */
const KIT = `const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const R = () => { const c = window.PANEL.firstElementChild; return c.shadowRoot || c; };
  const q = (s) => R().querySelector(s), qa = (s) => [...R().querySelectorAll(s)], txt = (s) => { const e = q(s); return e ? e.textContent.replace(/\\s+/g, ' ').trim() : null; };
  const metti = async (id, v) => { window.S[id] = window.st(id, v, window.S[id].attributes); window.push(); await sleep(250); };
  const tab = (re) => qa('#hb-tabs button').find((b) => re.test(b.textContent)).click();
  const scrivi = (i, v) => { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); };
  const visibile = (e) => { const b = e.getBoundingClientRect(); return !e.hidden && b.width > 200 && b.top >= 0 && b.bottom <= innerHeight; };`;
/* rilevatori di fumo: riposo, allarme, sensore che sparisce mentre è in allarme, «Ho visto», fine */
const FUMO = `(async () => { ${KIT}
  const id = 'binary_sensor.kitchen_smoke', box = () => q('#smoke-alert'), chip = () => txt('.sens.smk'), o = { riposo: box().hidden, chip: chip() };
  scrollTo(0, 900); await metti(id, 'on'); await sleep(300);
  o.titolo = txt('#smoke-title'); o.visibile = visibile(box()); o.chipOn = chip();
  await metti(id, 'unavailable'); o.sparito = !box().hidden;
  q('#smoke-ack').click(); await sleep(250); o.visto = box().hidden; o.riga = txt('.smk-tile .st-state');
  await metti(id, 'off'); o.fine = txt('.smk-tile .st-state'); o.avvisoFine = box().hidden;
  await metti(id, 'unavailable'); o.muto = txt('#smoke-sub');
  await metti(id, 'off'); scrollTo(0, 0);
  return o;
})()`;
/* editor: due sensori del terreno in più nella zona 2 e un sensore ESP32 senza classe come rilevatore, poi salva */
const EDITOR = `(async () => { ${KIT}
  const righe = () => qa('.garden-card').map((c) => [...c.querySelectorAll('.g-moisture')].map((m) => m.textContent.replace(/\\s+/g, ' ').trim()).join(' / '));
  const o = { prima: righe() };
  q('[data-home="rooms"]').click(); await sleep(500); tab(/Giardino|Garden/); await sleep(200);
  q('#hb-body .hf-add[data-f="g2.moist"]').click(); await sleep(300);
  for (const id of ['sensor.moist_zone2_b', 'sensor.moist_zone2_c']) { q('#hk-list [data-id="' + id + '"]').click(); await sleep(80); }
  q('#hk-done').click(); await sleep(200); tab(/Stanze|Rooms/); await sleep(200);
  q('.hr[data-i="1"] .hr-head').click(); await sleep(300); q('#hb-body .hf-add[data-f="r1.smoke"]').click(); await sleep(300);
  o.separatore = !!q('#hk-list .hk-sep'); q('#hk-list [data-id="binary_sensor.esp32_gpio4"]').click(); await sleep(80); q('#hk-done').click(); await sleep(200);
  q('#hb-save').click(); await sleep(1300);
  const d = window.SAVES[0].devices; o.zona1 = [d.garden_z1_moist, d.garden_z1_moist_more]; o.zona2 = [d.garden_z2_moist].concat(d.garden_z2_moist_more || []); o.fumo = window.SAVES[0].rooms[1].smoke;
  o.dopo = righe(); o.rilevatori = qa('.sens.smk').length;
  return o;
})()`;
/* tariffa: unica → tre fasce → sensore del prezzo → di nuovo unica, sempre dalla finestra e dal salvataggio */
const TARIFFA = `(async () => { ${KIT}
  const stato = () => ({ vista: !q('#view-en').hidden, prezzo: txt('#pb-main'), poi: txt('#pb-sub'), ieri: qa('.kpi .k-c')[1].textContent.trim(), scheda: !q('#en-bands').hidden, barre: qa('.day .bar2.tb').length });
  const apri = async () => { q('#en-price').click(); await sleep(300); }, salva = async () => { q('#pr-ok').click(); await sleep(1500); };
  q('.dock [data-view="en"]').click(); await sleep(600);
  const o = { unica: stato() };
  await apri(); o.modiNascosti = q('#pr-mode').hidden; q('#pr-more').click(); await sleep(100); q('#pr-ok').click(); await sleep(150); o.vuota = window.TARIFFS.length;
  const p = { f1: '0.31', f2: '0.27', f3: '0.22' }; qa('#pr-bands input').forEach((i) => scrivi(i, p[i.dataset.b])); await salva();
  o.fasce = stato(); q('#tb-per [data-p="today"]').click(); await sleep(100); o.oggi = qa('.tb-v b').map((b) => b.firstChild.textContent);
  o.larga = document.documentElement.scrollWidth > innerWidth;
  // «Stanze e dispositivi» salvato dopo: la tariffa resta
  q('.dock [data-view="home"]').click(); await sleep(100); q('[data-home="rooms"]').click(); await sleep(500); q('.hr[data-i="0"] .hr-head').click(); await sleep(200);
  q('#hb-body .hf-add[data-f="r0.lights"]').click(); await sleep(250); q('#hk-list [data-id="light.hall"]').click(); q('#hk-done').click(); await sleep(150); q('#hb-save').click(); await sleep(1300);
  q('.dock [data-view="en"]').click(); await sleep(600); o.dopoStanze = stato().prezzo;
  await apri(); q('#pr-mode [data-m="entity"]').click(); await sleep(150); q('.pr-e[data-id="sensor.energy_price"]').click(); await salva(); o.sensore = stato();
  await metti('sensor.energy_price', 'unavailable'); o.muto = stato().prezzo;
  await apri(); q('#pr-mode [data-m="one"]').click(); await sleep(100); scrivi(q('#pr-in'), '0.3'); window.S['input_number.prezzo_energia'] = window.S['input_number.energy_price'] = window.st('input_number.prezzo_energia', '0.3', {}); window.push(); await salva(); o.torna = stato();
  o.inviate = window.TARIFFS; return o;
})()`;
/* scheda scritta a mano (YAML): elenco di sensori con nome, rilevatore e tariffa nella configurazione */
const YAML = `(async () => { ${KIT}
  const card = (extra) => ({ config: { card: { language: LANG, assets: '../../dist/btn/', ...extra, entities: { lights: { cucina: 'light.kitchen' }, smoke: { cucina: 'binary_sensor.kitchen_smoke' }, energy: { power: 'sensor.house_power', energyTotal: 'sensor.house_energy', appliances: [], tariff: { f1: 0.3, f23: 0.2 } } },
    garden: { zones: [{ name: 'Orto', switch: 'switch.irr_zone1', moisture: ['sensor.moist_zone1', { entity: 'sensor.moist_zone2_b', name: 'Serra' }] }, { switch: 'valve.irr_zone2', moisture: 'sensor.moist_zone2' }] } } } });
  window.PANEL.panel = card({}); await sleep(1200);
  const o = { orto: qa('.garden-card')[0].querySelectorAll('.g-moisture').length, serra: qa('.garden-card .gm-name').map((n) => n.textContent)[1], sola: qa('.garden-card')[1].querySelectorAll('button.g-moisture').length, fumo: qa('.sens.smk').length };
  q('.dock [data-view="en"]').click(); await sleep(500); o.prezzo = txt('#pb-main'); q('#en-price').click(); await sleep(300); o.dove = txt('#pr-where'); q('#pr-ok').click(); await sleep(150); o.inviate = window.TARIFFS.length;
  /* la valuta è un testo libero: nell'HTML della pagina Energia e della finestra del prezzo resta testo */
  window.PANEL.panel = card({ currency: '<i class="rotto">¤</i>' }); await sleep(1200); q('.dock [data-view="en"]').click(); await sleep(500); q('#en-price').click(); await sleep(300);
  o.valuta = [txt('#en-kpis').includes('<i class="rotto">'), txt('#pr-bands').includes('<i class="rotto">'), qa('.rotto').length].join();
  return o;
})()`;

/* 3.10.1 · testi ostili in ogni voce scritta a mano e nei nomi di Home Assistant: nella pagina restano testo, in tutte le viste e nelle finestre.
   Prima passavano le icone di stanze e scene, la chiave dei rilevatori, l'umidità di esempio, il limite del contatore e le immagini personali */
const OSTILE = `(async () => { ${KIT}
  const M = '"><img src=x onerror="window.COLPITI=(window.COLPITI||0)+1"><i class="rotto"></i>', fumo = { entity: 'binary_sensor.kitchen_smoke', name: M, type: M };
  const conta = () => [qa('.rotto').length, qa('img[src="x"]').length, window.COLPITI || 0].join();
  const giro = async (card) => {
    window.PANEL.panel = { config: { card: { language: LANG, assets: '../../dist/btn/', entry_id: 'test_entry', currency: M, vacuum_model: M,
      scenes: [{ id: 'cinema', name: M, sub: M, icon: M, image: M, color1: M, color2: M, lights: ['light.kitchen'] }, { id: M, name: M, sub: M, icon: M, color1: M, color2: M, entity: 'scene.movie' }],
      garden: { zones: [{ name: M, switch: 'switch.irr_zone1', moisture: [{ entity: 'sensor.moist_zone1', name: M, demo: M }, { entity: 'sensor.moist_zone2', name: M, demo: M }] }, { name: M, switch: 'valve.irr_zone2', moisture: { entity: 'sensor.moist_zone2', demo: M } }] },
      ...card, entities: { alarm: 'alarm_control_panel.home', weather: 'weather.home', climate: 'climate.living', cameras: [{ cam: 'camera.ingresso', img: 'camera.ingresso', live: 'camera.ingresso', name: M, n: M }],
        energy: { power: 'sensor.house_power', energyTotal: 'sensor.house_energy', appliances: [{ p: 'sensor.washing_machine_power', n: M, ic: M, c: M, counter: 'sensor.house_power', counter_limit: '9999' + M }] }, ...card.entities } } } };
    await sleep(1200);
    for (const b of qa('.dock [data-view]')) { b.click(); await sleep(300); }
    return { stanze: qa('.room').length, testo: qa('.room h3')[0].textContent.includes('onerror'), colpi: conta() };
  };
  const nomi = Object.keys(window.S); nomi.forEach((id) => { window.S[id] = window.st(id, window.S[id].state, { ...window.S[id].attributes, friendly_name: M }); });
  Object.values(window.PANEL.hass.areas || {}).forEach((a) => { a.name = M; }); window.push();
  localStorage.setItem('aurora-v3-img', JSON.stringify({ scena_cinema: { src: M, on: M, off: M }, sc_cinema: { src: M, on: M, off: M } }));
  const o = {};
  o.stanze = await giro({ rooms: [{ name: M, icon: M, image: M, color: M, lights: [{ entity: 'light.kitchen', name: M, icon: M, image: M }], motion: ['binary_sensor.kitchen_motion'], openings: [{ entity: 'binary_sensor.kitchen_window', name: M, type: M }], covers: [{ entity: 'cover.living_shutter', name: M, type: M }], smoke: [fumo], temperature: ['sensor.living_temp'] }] });
  q('[data-home="rooms"]').click(); await sleep(500); for (const b of qa('#hb-tabs button')) { b.click(); await sleep(120); } o.finestra = conta(); q('#hb-cancel').click(); await sleep(300);
  q('.dock [data-view="home"]').click(); await sleep(300); const s = q('#scenes .scene'); R().host.dataset.edit = '1'; s.querySelector('.edit-badge').click(); await sleep(300); o.immagini = [q('#editor').classList.contains('open'), conta()].join();
  o.standard = await giro({ entities: { smoke: { [M]: fumo }, extraLights: [{ k: M, n: M, id: 'light.tv_strip', ic: M, room: M }] } }).catch((e) => e.name + ', ' + conta());
  return o;
})()`;

/* 3.10.1 · un pacchetto arrivato dopo la plancia, che si registra in cima al file e si prepara sotto (come Cornice): deve partire, una volta sola */
const TARDI = `(async () => {
  const s = document.createElement('script');
  s.textContent = "(window.AuroraGlassPacks = window.AuroraGlassPacks || []).push({ id: 'prova', name: 'Prova', version: '1.0.0', glass: '3.3.0', mount: function () { window.PARTITO = (window.PARTITO || 0) + PRONTO.uno; return {}; } }); var PRONTO = { uno: 1 };";
  document.head.appendChild(s); await new Promise((r) => setTimeout(r, 200)); return window.PARTITO || 0;
})()`;

/* anteprima del sito: le due tapparelle di esempio si muovono davvero, l'allarme fumo di prova parte e si ferma, le fasce si provano */
const DEMO_CV = `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const rows = [...document.querySelectorAll('.cv-row')];
  if (rows.length !== 2) return { righe: rows.length };
  const tenda = rows[1], st = () => tenda.querySelector('.cv-st').textContent.trim();
  const prima = st();
  tenda.querySelector('[data-a="open"]').click(); await sleep(3200);
  return { righe: rows.length, prima, dopo: st() };
})()`;
const DEMO_310 = `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), q = (s) => document.querySelector(s), qa = (s) => [...document.querySelectorAll(s)], o = {};
  o.riposo = q('#smoke-alert').hidden; q('#sim-smoke').click(); await sleep(400); o.allarme = !q('#smoke-alert').hidden; q('#smoke-ack').click(); await sleep(200); o.visto = q('#smoke-alert').hidden;
  o.umidita = qa('.garden-card').map((c) => c.querySelectorAll('.g-moisture').length).join();
  q('.dock [data-view="en"]').click(); await sleep(400); o.unica = q('#en-bands').hidden; q('#en-price').click(); await sleep(250); q('#pr-more').click(); await sleep(100);
  qa('#pr-bands input').forEach((i) => { i.value = '0.25'; i.dispatchEvent(new Event('input', { bubbles: true })); }); q('#pr-ok').click(); await sleep(500);
  o.fasce = !q('#en-bands').hidden && qa('.tb-row').length; o.barre = qa('.day .bar2.tb').length;
  /* 3.10.1 · ogni barra è alta quanto dice il suo numero (prima, dal 75% in su, erano tutte uguali) e resta nel riquadro */
  const g = qa('.day').map((d) => ({ v: parseFloat(d.querySelector('.d-v').textContent.replace(',', '.')), h: d.querySelector('.bar2').getBoundingClientRect().height }));
  const mv = Math.max(...g.map((x) => x.v)), mh = Math.max(...g.map((x) => x.h)), box = q('#en-days').getBoundingClientRect();
  o.storte = g.filter((x) => Math.abs(x.h / mh - Math.max(.03, x.v / mv)) > .02).length; o.diverse = new Set(g.map((x) => x.v)).size > 5;
  o.fuori = qa('.day > *').filter((e) => { const b = e.getBoundingClientRect(); return b.height && (b.top < box.top - 1 || b.bottom > box.bottom + 1); }).length; o.v3 = (q('.brand').textContent + q('footer.note').textContent).includes('v3');
  return o;
})()`;

/* costo di ieri nel banco: 0,25 kWh ogni ora, con i conti di tariffe.js (provati da tools/check_tariffe.mjs) */
vm.runInThisContext(fs.readFileSync(path.join(ROOT, "src", "js", "tariffe.js"), "utf8"));
const TF = globalThis.AuroraTariffe;
const midnight = (off) => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + off).getTime(); };
const hours = (from, to) => { const r = []; for (let t = from; t < to; t += 3600e3) r.push(t); return r; };
const money = (v, lang) => v.toLocaleString(lang === "it" ? "it-IT" : "en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const yesterday = (price) => hours(midnight(-1), midnight(0)).reduce((s, t) => s + 0.25 * price(t), 0);
const same = (where, what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) fail(where, `${what} = ${JSON.stringify(got)} (atteso ${JSON.stringify(want)})`); };

function check310(where, lang, fumo, ed, tar, yaml) {
  const it = lang === "it";
  same(where, "fumo", fumo, it
    ? { riposo: true, chip: "Fumo ok", titolo: "Fumo rilevato: Kitchen", visibile: true, chipOn: "Fumo in allarme", sparito: true, visto: true, riga: "Fumo rilevato, poi non ha più risposto", fine: "Nessun fumo", avvisoFine: true, muto: "Il rilevatore non risponde: controllalo" }
    : { riposo: true, chip: "Smoke ok", titolo: "Smoke detected: Kitchen", visibile: true, chipOn: "Smoke triggered", sparito: true, visto: true, riga: "Smoke detected, then it stopped responding", fine: "No smoke", avvisoFine: true, muto: "The detector is not responding: check it" });
  same(where, "umidità prima", ed.prima.map((x) => x.split(" / ").length), [1, 1]);
  same(where, "zona con un sensore solo", ed.zona1, ["sensor.moist_zone1", undefined].filter((x) => x !== undefined).concat(null).slice(0, ed.zona1.length));
  same(where, "zona 2 salvata", ed.zona2, ["sensor.moist_zone2", "sensor.moist_zone2_b", "sensor.moist_zone2_c"]);
  same(where, "righe dopo", ed.dopo.map((x) => x.split(" / ").length), [1, 3]);
  same(where, "rilevatori salvati", ed.fumo, ["binary_sensor.kitchen_smoke", "binary_sensor.esp32_gpio4"]);
  same(where, "elenco con i sensori senza tipo", [ed.separatore, ed.rilevatori], [true, 2]);
  const t3 = TF.from({ f1: 0.31, f2: 0.27, f3: 0.22 }), now = TF.at(t3, Date.now());
  same(where, "tariffa unica", [tar.unica.scheda, tar.unica.barre, tar.unica.ieri, tar.modiNascosti, tar.vuota], [false, 0, money(yesterday(() => 0.3), lang), true, 0]);
  same(where, "tre fasce", [tar.fasce.vista, tar.fasce.scheda, tar.fasce.barre, tar.fasce.ieri, tar.larga], [true, true, 14, money(yesterday((t) => t3.bands[TF.at(t3, t)].p), lang), false]);
  if (!tar.fasce.prezzo.includes(t3.bands[now].id) || !tar.fasce.poi.includes(t3.bands[TF.next(t3, Date.now()).i].id)) fail(where, `fascia di adesso: ${tar.fasce.prezzo} · ${tar.fasce.poi}`);
  const today = [0, 0, 0]; hours(midnight(0), Date.now()).forEach((t) => { today[TF.band(t)] += 0.25; });
  same(where, "kWh di oggi per fascia", tar.oggi.map((x) => parseFloat(x.replace(",", "."))), today);
  same(where, "tariffa dopo aver salvato le stanze", tar.dopoStanze, tar.fasce.prezzo);
  same(where, "prezzo da un sensore", [tar.sensore.prezzo.includes(it ? "0,187" : "0.187"), tar.sensore.scheda, tar.sensore.ieri], [true, false, money(yesterday((t) => (new Date(t).getHours() < 7 ? 0.1 : 0.3)), lang)]);
  same(where, "sensore che non risponde", tar.muto, it ? "Prezzo non disponibile" : "Price not available");
  same(where, "ritorno alla tariffa unica", [tar.torna.scheda, tar.torna.ieri], [false, money(yesterday(() => 0.3), lang)]);
  same(where, "tariffe inviate", tar.inviate, [{ f1: 0.31, f2: 0.27, f3: 0.22 }, { entity: "sensor.energy_price" }, null]);
  same(where, "scheda scritta a mano", [yaml.orto, yaml.serra, yaml.sola, yaml.fumo, yaml.prezzo.includes(TF.at(TF.from({ f1: .3, f23: .2 }), Date.now()) ? "F23" : "F1"), /configura/.test(yaml.dove), yaml.inviate, yaml.valuta], [2, "Serra", 0, 1, true, true, 3, "true,true,0"]);
}

async function runPage([page, lang, w, mobile]) {
  const { browserContextId } = await send("Target.createBrowserContext");
  const { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const mine = []; events.set(sessionId, mine);
  await send("Runtime.enable", {}, sessionId);
  await send("Page.enable", {}, sessionId);
  await send("Emulation.setFocusEmulationEnabled", { enabled: true }, sessionId);
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId);
    if (!r.result || r.exceptionDetails) throw new Error(r.exceptionDetails ? r.exceptionDetails.exception?.description || r.exceptionDetails.text : r.message);
    return r.result.value;
  };
  const open = async () => {
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 1, mobile }, sessionId);
    await send("Page.navigate", { url: fileUrl(page) + "?lang=" + lang }, sessionId);
    await sleep(3000);
  };
  const where = `${page.split("/").pop()}?lang=${lang} @${w}px`;
  try {
    await open();
    const size = await evaluate("({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })");
    if (size.sw > size.cw) fail(where, `scroll orizzontale (${size.sw} > ${size.cw} px)`);
    if (page.includes("harness") && w === 390) {
      const res = await evaluate(SCENARIO);
      if (res.missing) fail(where, "manca " + res.missing);
      else {
        for (const [k, re] of Object.entries(ATTESI[lang])) if (!re.test(res[k] || "")) fail(where, `${k} = ${JSON.stringify(res[k])}`);
        if (res.cpu !== "—") fail(where, `CPU non disponibile mostrata come ${JSON.stringify(res.cpu)}`);
        if (!/^40°C$|^40°F$|^104°F$/.test(res.temp || "")) fail(where, `temperatura in °F mostrata come ${JSON.stringify(res.temp)}`);
        if (!res.editorAperto || !res.sysmon) fail(where, "nell'editor Server & UPS manca l'aiuto per System Monitor");
        if (!res.nonRiavviato) fail(where, "plancia vuota tra l'aggiornamento e il riavvio");
        for (const [k, v] of Object.entries(ATTESI_CV[lang])) if ((res.cv || {})[k] !== v) fail(where, `tapparelle ${k} = ${JSON.stringify((res.cv || {})[k])} (atteso ${JSON.stringify(v)})`);
      }
    }
    if (page.includes("index") && w === 390) {
      const d = await evaluate(DEMO_CV);
      const want = lang === "it" ? ["Chiusa", "Aperta"] : ["Closed", "Open"];
      if (d.righe !== 2 || d.prima !== want[0] || d.dopo !== want[1]) fail(where, "tapparelle dell'anteprima: " + JSON.stringify(d));
    }
    if (SHOTS) {
      const shot = await send("Page.captureScreenshot", { format: "png" }, sessionId);
      fs.mkdirSync(SHOTS, { recursive: true });
      fs.writeFileSync(path.join(SHOTS, where.replace(/[^a-z0-9@.=-]+/gi, "_") + ".png"), Buffer.from(shot.data, "base64"));
    }
    /* 3.10.0 · su una pagina appena aperta, a tutte e due le larghezze */
    if (page.includes("harness")) {
      if (!await evaluate("window.VECCHIA === window.AuroraApp")) fail(where, "la vecchia scheda Aurora v3 non ritrova la sua plancia");
      await evaluate("localStorage.clear()"); await open();
      const fumo = await evaluate(FUMO), ed = await evaluate(EDITOR), tar = await evaluate(TARIFFA), yaml = await evaluate(YAML.replace("LANG", JSON.stringify(lang)));
      check310(where, lang, fumo, ed, tar, yaml);
      same(where, "pacchetto arrivato dopo la plancia", await evaluate(TARDI), 1);
      const ost = await evaluate(OSTILE.replace("LANG", JSON.stringify(lang)));
      same(where, "testi ostili", ost, { stanze: { stanze: 1, testo: true, colpi: "0,0,0" }, finestra: "0,0,0", immagini: "true,0,0,0", standard: { stanze: 5, testo: false, colpi: "0,0,0" } });
    } else same(where, "anteprima 3.10.0", await evaluate(DEMO_310), { riposo: true, allarme: true, visto: true, umidita: "2,1", unica: true, fasce: 3, barre: 14, storte: 0, diverse: true, fuori: 0, v3: false });
  } catch (err) { fail(where, err.message.split("\n")[0]); }
  for (const e of mine) {
    if (e.method === "Runtime.exceptionThrown") fail(where, "errore JavaScript: " + (e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text).split("\n")[0]);
    if (e.method === "Runtime.consoleAPICalled" && e.params.type === "error") fail(where, "console.error: " + e.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 200));
  }
  await send("Target.disposeBrowserContext", { browserContextId });
}

try {
  let ver;
  for (let i = 0; i < 60 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); } catch { await sleep(250); } }
  if (!ver) throw new Error("Chrome non risponde: " + CHROME);
  ws = new WebSocket(ver.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result || m.error); pending.delete(m.id); } else if (m.method && events.has(m.sessionId)) events.get(m.sessionId).push(m);
  });
  const jobs = [];
  for (const page of ["src/tests/harness.html", "src/index.html"]) for (const lang of ["it", "en"]) for (const size of [[390, true], [1280, false]]) jobs.push([page, lang, ...size]);
  const lane = async () => { while (jobs.length) await runPage(jobs.shift()); };
  await Promise.all(Array.from({ length: os.availableParallelism() >= 8 ? 8 : 4 }, lane));
} catch (err) {
  fail("banco", err.message);
} finally {
  try { ws?.close(); } catch {}
  chrome.kill();
  await sleep(500);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
if (problems.length) {
  console.error(`check_harness: ${problems.length} problemi`);
  problems.forEach((p) => console.error("  " + p));
  process.exit(1);
}
console.log("check_harness: banco e anteprima senza errori, IT/EN, 390 e 1280 px, irrigazione, tapparelle, Server, editor, rilevatori di fumo, umidità per zona e tariffe a fasce provati");

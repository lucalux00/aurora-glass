/* ============================================================================
   AURORA GLASS v3 — lingue
   Il codice è scritto in italiano: T("frase") restituisce la frase nella lingua
   scelta. {n}, {p}, ... vengono sostituiti con i valori passati: T("{n} luci", { n: 3 }).
   Per aggiungere una lingua basta un altro dizionario come EN.
   ========================================================================== */
(function (g) {
  var EN = {
    /* stanze e luci di esempio */
    "Salotto": "Living room", "Ingresso": "Entrance", "Corridoio": "Hallway", "Cucina": "Kitchen", "Balcone": "Balcony", "Camera": "Bedroom", "Cameretta": "Kids' room",
    "Bagno piccolo": "Small bathroom", "Bagno doccia": "Shower room", "Lavanderia": "Laundry", "Sgabuzzino": "Storage room",
    "Zona giorno": "Living area", "Zona notte": "Sleeping area", "Bagni": "Bathrooms", "Servizi": "Utility", "Stanza": "Room",
    "Porta ingresso": "Front door", "Balcone salotto": "Living room balcony", "Balcone cucina": "Kitchen balcony", "Finestra cameretta": "Kids' room window",
    "Balcone camera": "Bedroom balcony", "Finestra bagno": "Bathroom window", "Finestra lavanderia": "Laundry window", "Serratura": "Lock",
    "Aperta": "Open", "Chiusa": "Closed", "Aperto": "Open", "Chiuso": "Closed", "Sbloccata": "Unlocked", "Bloccata": "Locked",
    /* libreria immagini */
    "Luci": "Lights", "Scene": "Scenes", "Sensori": "Sensors", "Allarme": "Alarm", "Clima": "Climate",
    "Bagno 1": "Bathroom 1", "Doccia": "Shower", "Notte": "Night", "Esco": "Leaving", "Movimento": "Motion", "Porta": "Door", "Finestra": "Window",
    "Cancello": "Gate", "Off": "Off", "Fuori": "Away", "Scattato": "Triggered",
    /* 3.10.0 · tariffa a fasce o prezzo da un sensore */
    "lun-ven 8-19": "Mon-Fri 8-19", "lun-ven 7-8 e 19-23, sabato 7-23": "Mon-Fri 7-8 and 19-23, Saturday 7-23", "lun-sab 23-7, domenica e festivi": "Mon-Sat 23-7, Sundays and holidays",
    "lun-ven 19-8, sabato, domenica e festivi": "Mon-Fri 19-8, Saturdays, Sundays and holidays",
    "Fino alle {t}": "Until {t}", "Fino a domani alle {t}": "Until tomorrow at {t}", "Fino a {d} alle {t}": "Until {d} at {t}", "{u}, poi {f} a {p}": "{u}, then {f} at {p}",
    "Adesso {f}: {p}": "Now {f}: {p}", "Adesso {p}": "Now {p}", "in corso": "now", "Prezzo non disponibile": "Price not available", "Prezzo letto da {n}": "Price read from {n}",
    "{n} non risponde: aspetto il prossimo prezzo": "{n} is not responding: waiting for its next price", "Prezzo dell'energia (esempio)": "Energy price (example)",
    "Consumi per fascia": "Usage by time band", "Mese": "Month", "Anno": "Year",
    "Per dividere i consumi per fascia serve il contatore dei kWh della casa (Stanze e dispositivi → Energia): Home Assistant ne registra una lettura ogni ora.": "Splitting your usage by time band needs the home's kWh meter (Rooms and devices → Energy): Home Assistant records a reading every hour.",
    "La tariffa (unica, a fasce F1, F2 e F3 o da un sensore) si imposta nella pagina Energia, toccando il prezzo.": "The tariff (single rate, F1, F2 and F3 time bands or from a sensor) is set on the Energy page, by tapping the price.",
    "Tipo di tariffa": "Type of tariff", "Tariffa unica": "Single rate", "un prezzo solo": "one price", "Due fasce": "Two bands", "F1 e F23": "F1 and F23", "Tre fasce": "Three bands", "F1, F2 e F3": "F1, F2 and F3",
    "Da un sensore": "From a sensor", "prezzo variabile": "variable price", "Ho una tariffa a fasce o variabile": "I have a time-of-use or variable rate",
    "Prezzo di un kWh in {f}": "Price of a kWh in {f}",
    "Scrivi quanto ti costa in tutto un kWh in ogni fascia: il prezzo dell'energia in bolletta più trasporto, oneri e imposte. Le ore delle fasce le fissa l'ARERA e sono uguali per tutti i contratti.": "Enter what a kWh costs you all-in for each band: the energy price on your bill plus transport, charges and taxes. F1, F2 and F3 are the Italian time bands: the regulator (ARERA) sets their hours, the same for every contract.",
    "Scegli il sensore che dice quanto costa un kWh adesso: i costi lo seguono ora per ora.": "Choose the sensor that tells what a kWh costs right now: costs follow it hour by hour.",
    "Non trovo sensori con un prezzo al kWh. Servono in €/kWh, centesimi/kWh o €/MWh, come quelli delle integrazioni con i prezzi dell'energia.": "I can't find any sensor with a price per kWh. It needs to be in €/kWh, cents/kWh or €/MWh, like those of the energy price integrations.",
    "Per le ore passate vale il prezzo registrato da Home Assistant. Dove non c'è, il costo è una stima (≈) con il prezzo di adesso.": "Past hours use the price recorded by Home Assistant. Where there is none, the cost is an estimate (≈) at the current price.",
    "Scegli il sensore del prezzo": "Choose the price sensor", "Scrivi un prezzo per ogni fascia, tra {a} e {b}": "Enter a price for every band, between {a} and {b}",
    "Tariffa salvata in Home Assistant": "Tariff saved in Home Assistant", "Viene salvata in Home Assistant: vale su tutti i tuoi dispositivi.": "It is saved in Home Assistant: it applies on all your devices.",
    "Resta salvata su questo dispositivo.": "It stays saved on this device.",
    "La tariffa è salvata in Home Assistant: per cambiarla serve un utente amministratore.": "The tariff is saved in Home Assistant: changing it needs an administrator.",
    "La tariffa è scritta nella configurazione della scheda: si cambia lì.": "The tariff is written in the card configuration: change it there.",
    /* 3.10.0 · più sensori di umidità per zona */
    "sensori in %, anche più di uno per zona": "sensors in %, more than one per zone is fine", "Vicino casa": "Near the house", "In fondo": "Far end",
    /* 3.10.0 · rilevatori di fumo, gas e monossido */
    "Fumo": "Smoke", "Gas": "Gas", "Monossido": "Carbon monoxide", "Fumo e gas": "Smoke and gas", "Simula fumo": "Simulate smoke", "Ho visto": "Got it", "ok": "ok",
    "Nessun fumo": "No smoke", "Nessuna fuga di gas": "No gas leak", "Nessun monossido": "No carbon monoxide",
    "Fumo rilevato": "Smoke detected", "Gas rilevato": "Gas detected", "Monossido rilevato": "Carbon monoxide detected", "Allarme fumo e gas": "Smoke and gas alarm",
    "Controlla subito. Se c'è un incendio, esci e chiama i soccorsi.": "Check right away. If there is a fire, get out and call the emergency services.",
    "Non accendere luci né fiamme: apri le finestre, esci e chiama i soccorsi.": "Don't switch lights on or light a flame: open the windows, get out and call the emergency services.",
    "Esci subito all'aria aperta e chiama i soccorsi: il monossido non si vede e non ha odore.": "Get out into fresh air now and call the emergency services: you can't see or smell carbon monoxide.",
    "Controlla subito. In caso di pericolo esci e chiama i soccorsi.": "Check right away. If you are in danger, get out and call the emergency services.",
    "poi non ha più risposto": "then it stopped responding", "Il rilevatore non risponde: controllalo": "The detector is not responding: check it", "Nessun rilevatore risponde: controllali": "No detector is responding: check them",
    "in allarme": "triggered",
    "Nessun allarme": "No alarm", "{n} rilevatore non risponde": "{n} detector not responding", "{n} rilevatori non rispondono": "{n} detectors not responding",
    "rilevatori di fumo, gas e monossido: se uno scatta, la plancia avvisa in ogni pagina": "smoke, gas and carbon monoxide detectors: if one goes off, every page of the dashboard warns you",
    "{n} rilevatore di fumo o gas": "{n} smoke or gas detector", "{n} rilevatori di fumo o gas": "{n} smoke or gas detectors",
    "I rilevatori di fumo, gas e monossido si scelgono nella scheda Stanze, dentro la loro stanza.": "Smoke, gas and carbon monoxide detectors are chosen in the Rooms tab, inside their room.",
    "Sensori senza tipo": "Sensors without a type", "Non dicono a Home Assistant che cosa sono (capita con quelli fatti con ESP32). Se uno è il tuo, sceglilo lo stesso.": "They don't tell Home Assistant what they are (it happens with home-made ESP32 ones). If one of them is yours, pick it anyway.",
    /* scene */
    "Buongiorno": "Good morning", "Cucina, corridoio, bagno": "Kitchen, hallway, bathroom", "Buongiorno! Cucina, corridoio e bagno accesi.": "Good morning! Kitchen, hallway and bathroom are on.",
    "Cinema": "Cinema", "Solo il salotto": "Living room only", "Scena Cinema: solo il salotto resta acceso.": "Cinema scene: only the living room stays on.",
    "Cena": "Dinner", "Cucina e salotto": "Kitchen and living room", "Scena Cena: cucina e salotto accesi.": "Dinner scene: kitchen and living room are on.",
    "Buonanotte": "Good night", "Spegne tutto · allarme notte": "All off · night alarm", "Buonanotte! Luci spente, allarme in modalità notte.": "Good night! Lights off, alarm in night mode.",
    "Esco di casa": "Leaving home", "Spegne tutto · allarme fuori": "All off · away alarm", "Casa chiusa: luci spente, allarme inserito.": "House locked up: lights off, alarm armed.",
    "Spegne tutte le luci": "Turns all lights off", "Luci spente.": "Lights off.", "Scena {n}: luci impostate.": "{n} scene: lights set.", "Scena {n} avviata.": "{n} scene started.",
    "Scena {n}": "{n} scene", "Scena {n}: invio i comandi…": "{n} scene: sending commands…",
    "{n} luce non ha risposto": "{n} light did not respond", "{n} luci non hanno risposto": "{n} lights did not respond", "luci come previsto": "lights as expected",
    "{n} non raggiungibile": "{n} unreachable", "{n} non raggiungibili": "{n} unreachable",
    /* allarme */
    "Disattivato": "Disarmed", "Casa libera. Scegli una modalità per armare l'allarme.": "Nobody is watching. Pick a mode to arm the alarm.",
    "Allarme off": "Alarm off", "Armato · Notte": "Armed · Night", "Porte e finestre sorvegliate. Il movimento interno viene ignorato.": "Doors and windows are watched. Indoor motion is ignored.",
    "Allarme notte": "Night alarm", "Armato · Fuori casa": "Armed · Away", "Tutta la casa è sorvegliata, compreso il movimento interno.": "The whole house is watched, indoor motion included.",
    "Allarme fuori casa": "Away alarm", "Si sta armando…": "Arming…", "L'allarme si inserirà tra pochi secondi.": "The alarm will arm in a few seconds.",
    "Allarme in inserimento": "Alarm arming", "ALLARME ATTIVO": "ALARM TRIGGERED", "L'allarme è scattato. Controlla le telecamere.": "The alarm went off. Check the cameras.",
    "allarme: serve il codice": "alarm: code needed", "allarme non trovato": "alarm not found", "Centrale allarme non trovata": "Alarm panel not found",
    "Allarme: la centrale non ha eseguito il comando (codice errato o non disponibile)": "Alarm: the panel did not carry out the command (wrong code or unavailable)",
    "Serve il codice per: {m}": "Code needed for: {m}", "Invio: {m}…": "Sending: {m}…", "Allarme attivo!": "Alarm triggered!",
    /* luci e sensori */
    "Non riuscito: {e}": "Failed: {e}", "errore di Home Assistant": "Home Assistant error",
    "Movimento {n}": "Motion {n}", "Luce {n}": "Light {n}", "Spenta": "Off", "Accesa": "On", "Accesa · {p}%": "On · {p}%",
    "{n}: dispositivo non disponibile": "{n}: device unavailable", "{n}: non risponde, non so se il comando è arrivato": "{n}: not responding, the command may not have arrived",
    "{n}: il comando non ha avuto effetto": "{n}: the command had no effect",
    "Nessun movimento": "No motion", "Non disponibile": "Unavailable", "Movimento!": "Motion!", "Movimento: {n}": "Motion: {n}", "Casa tranquilla": "All quiet at home",
    "{n} luce accesa": "{n} light on", "{n} luci accese": "{n} lights on", "Nessuna luce accesa": "No lights on", "Tutte le luci spente": "All lights off",
    "{n} non risponde": "{n} not responding", "{n} non rispondono": "{n} not responding",
    "{n} sensore offline": "{n} sensor offline", "{n} sensori offline": "{n} sensors offline", "Nessuna aperta": "None open", "Tutto chiuso": "All closed",
    "{n} apertura attiva": "{n} opening open", "{n} aperture attive": "{n} openings open",
    "adesso": "just now", "{n} s fa": "{n} s ago", "{n} min fa": "{n} min ago", "{n} h fa": "{n} h ago", "{n} g fa": "{n} d ago", "mai": "never",
    "Luci accese": "Lights on", "Tocca una luce per spegnerla": "Tap a light to turn it off", "Tutte le luci sono spente": "All lights are off", "Spegni tutte": "Turn all off", "Spegni {n}": "Turn off {n}", "{n}: spenta": "{n}: off",
    "Allarme: {s}": "Alarm: {s}", "Sensori di movimento": "Motion sensors", "Nessun movimento adesso": "No motion right now", "Movimento in {n} stanza": "Motion in {n} room", "Movimento in {n} stanze": "Motion in {n} rooms",
    "Movimento adesso": "Motion right now", "Ultimo movimento {t}": "Last motion {t}", "Apri Sicurezza": "Open Security", "Nessun movimento registrato": "No motion recorded yet", "Ultimo movimento: {n}": "Last motion: {n}",
    "Nessuna luce trovata: controlla le entità nella configurazione": "No lights found: check the entities in the configuration",
    "Spengo {n} luci…": "Turning off {n} lights…", "{n} luce è ancora accesa": "{n} light is still on", "{n} luci sono ancora accese": "{n} lights are still on",
    "{n} luce non risponde: non so se sia spenta": "{n} light is not responding: it may still be on", "{n} luci non rispondono: non so se siano spente": "{n} lights are not responding: they may still be on",
    "n.d.": "n/a", "Sensore di temperatura non disponibile": "Temperature sensor unavailable", "Sensori di movimento offline": "Motion sensors offline",
    "Nessun sensore di movimento risponde": "No motion sensor is responding", "Nessun movimento recente": "No recent motion",
    /* mondo, ora, effetti */
    "Mondo: {n}": "World: {n}", "Buon pomeriggio": "Good afternoon", "Buonasera": "Good evening", "Ora reale ripristinata": "Real time restored",
    "Nessuno": "None", "Meteo reale": "Real weather", "Gli effetti seguono il meteo reale": "Effects now follow the real weather",
    "Pioggia, neve, temporale e nebbia seguono il meteo di Home Assistant": "Rain, snow, storms and fog follow the Home Assistant weather",
    "Scegli un'entità meteo per seguire il meteo reale": "Pick a weather entity to follow the real weather", "Il mondo cambierà ogni 30 secondi": "The world will change every 30 seconds",
    "Casetta": "Little house", "Sole, luna, nuvole e la tua casetta con le finestre che si accendono": "Sun, moon, clouds and your little house with windows that light up",
    "Città": "City", "Grattacieli con finestre che si accendono, auto, aereo e insegne al neon": "Skyscrapers with windows that light up, cars, a plane and neon signs",
    "Montagna": "Mountains", "Cime innevate, funivia, baita, aurora boreale e neve che cade": "Snowy peaks, cable car, chalet, northern lights and falling snow",
    "Mare e faro": "Sea and lighthouse", "Onde che scorrono, barca a vela, gabbiani, delfino e un faro che gira": "Rolling waves, a sailing boat, seagulls, a dolphin and a turning lighthouse",
    "Foresta magica": "Magic forest", "Raggi di sole di giorno, lucciole, funghi luminosi e un gufo di notte": "Sunbeams by day, fireflies, glowing mushrooms and an owl at night",
    "Spazio": "Space", "Nebulose, pianeta con anelli, astronauta che fluttua, stelle cadenti, satellite e UFO": "Nebulae, a ringed planet, a floating astronaut, shooting stars, a satellite and a UFO",
    "Giappone": "Japan", "Monte Fuji, torii, pagoda, ciliegio con petali che cadono e lanterne": "Mount Fuji, torii, a pagoda, a cherry tree with falling petals and lanterns",
    "Cyberpunk": "Cyberpunk", "Metropoli al neon sotto la pioggia: insegne che sfarfallano, auto volanti, ologramma": "Neon city in the rain: flickering signs, flying cars, a hologram",
    "Natale": "Christmas", "Casa innevata con luci colorate, albero, pupazzo di neve e la slitta di Babbo Natale": "Snowy house with coloured lights, a tree, a snowman and Santa's sleigh",
    "Oceano": "Ocean", "Sott'acqua: banchi di pesci, meduse luminose, balena, sottomarino, alghe e bolle": "Underwater: schools of fish, glowing jellyfish, a whale, a submarine, seaweed and bubbles",
    "Pioggia": "Rain", "Temporale": "Thunderstorm", "Neve": "Snow", "Nebbia": "Fog", "Foglie d'autunno": "Autumn leaves", "Petali": "Petals", "Lucciole": "Fireflies",
    "Stelle cadenti": "Shooting stars", "Fuochi d'artificio": "Fireworks", "Bolle": "Bubbles", "Coriandoli": "Confetti",
    /* editor immagini */
    "Immagine troppo grande: non riesco a salvarla": "Image too large: it can't be saved",
    "Modifica immagine": "Edit image", "Un'immagine da spento (PNG) e una da acceso (meglio una GIF animata)": "One image for off (PNG) and one for on (an animated GIF works best)",
    "L'immagine mostrata per questo stato": "The image shown for this state", "Clic o trascina un file": "Click or drop a file", "Spento": "Off", "Acceso": "On", "Immagine": "Image",
    "Scegli un file immagine (PNG, JPG, GIF, WebP)": "Choose an image file (PNG, JPG, GIF, WebP)", "File troppo pesante (massimo 3 MB)": "File too large (3 MB max)",
    "Immagine aggiornata": "Image updated", "Immagine «{n}» applicata": "Image “{n}” applied", "Immagine originale ripristinata": "Original image restored",
    /* telecamere */
    "oggi": "today", "Ultimo movimento {t}": "Last motion {t}", "Immagine caricata alle {t}": "Image loaded at {t}", "Telecamera offline": "Camera offline",
    "HA non la raggiunge in questo momento": "Home Assistant can't reach it right now", "Anteprima non disponibile": "Preview unavailable", "tocca per aprire la telecamera": "tap to open the camera",
    "Diretta non disponibile": "Live view unavailable", "Stop": "Stop", "Diretta": "Live", "Aggiorna anteprima": "Refresh preview", "Apri": "Open",
    /* clima */
    "Auto": "Auto", "Freddo": "Cool", "Deumidifica": "Dry", "Ventola": "Fan", "Caldo": "Heat", "Raffrescamento": "Cooling", "Riscaldamento": "Heating",
    "Deumidificazione": "Drying", "Solo ventola": "Fan only", "Automatico": "Automatic", "Aria salone": "Air conditioner", "in pausa": "idle", "In casa {t} °C": "Indoors {t} °C",
    "Il climatizzatore non risponde: controlla la sua integrazione in Home Assistant.": "The air conditioner is not responding: check its integration in Home Assistant.",
    "Acceso ma in pausa: in casa ci sono {c}° e hai impostato {t}°. Abbassa la temperatura per far partire il raffrescamento.": "On but idle: it is {c}° indoors and you set {t}°. Lower the temperature to start cooling.",
    "Acceso ma in pausa: in casa ci sono {c}° e hai impostato {t}°. Alza la temperatura per far partire il riscaldamento.": "On but idle: it is {c}° indoors and you set {t}°. Raise the temperature to start heating.",
    "Clima: {m}": "Climate: {m}", "a {t}° (in casa {c}°)": "at {t}° (indoors {c}°)", "Clima: comando «{m}» a {t}° inviato": "Climate: “{m}” at {t}° sent",
    "Clima: comando «{m}» inviato": "Climate: “{m}” sent", "Climatizzatore non raggiungibile: nessun comando inviato": "Air conditioner unreachable: no command sent",
    /* energia */
    "in tempo reale": "live", "aggiornata ora": "updated just now", "aggiornata {n} s fa": "updated {n} s ago",
    "Lavatrice": "Washing machine", "Asciugatrice": "Dryer", "Lavastoviglie": "Dishwasher", "Forno": "Oven", "Multipresa": "Power strip", "Frigorifero": "Fridge",
    "Dato non disponibile": "Data unavailable", "Solo consumo di fondo": "Baseline only", "Consumo basso": "Low usage", "Consumo nella norma": "Normal usage",
    "Consumo alto": "High usage", "Attenzione: vicino al limite": "Warning: close to the limit",
    "Misura generale della casa · limite di avviso {l}": "Whole-house meter · warning limit {l}", "Tocca per cambiare la tariffa": "Tap to change the tariff",
    "Costa adesso": "Costs now", "Fondo": "Baseline", "Media 3 h": "3 h average", "Tensione": "Voltage",
    "Tariffa {p}": "Tariff {p}", "Tariffa non impostata": "Tariff not set", "Tariffa di esempio {p}": "Example tariff {p}",
    "Salvata in Home Assistant · ogni costo è kWh × tariffa": "Saved in Home Assistant · every cost is kWh × tariff",
    "Salvata su questo dispositivo · ogni costo è kWh × tariffa": "Saved on this device · every cost is kWh × tariff",
    "I costi arrivano dai tuoi sensori (≈ {p}). Imposta la tariffa della bolletta per i costi reali": "Costs come from your sensors (≈ {p}). Set the tariff from your bill for real costs",
    "Imposta il prezzo della tua bolletta per vedere i costi reali": "Set the price from your bill to see real costs", "Modifica": "Edit", "Imposta": "Set",
    "Oggi": "Today", "Ieri": "Yesterday", "Questo mese": "This month", "Stima fine mese ≈ {n} kWh": "End of month estimate ≈ {n} kWh", "Mese scorso": "Last month", "Quest'anno": "This year",
    "Altro (luci, standby…)": "Other (lights, standby…)", "Nessun elettrodomestico acceso": "No appliance running", "{n} kWh oggi": "{n} kWh today",
    "Costo reale:": "Real cost:", "Usa questo": "Use this", "I sensori che avevi già calcolano i costi a circa": "Your existing sensors work out costs at about",
    "Anteprima: la tariffa resta salvata solo in questo browser.": "Preview: the tariff is saved in this browser only.",
    "Viene salvata in Home Assistant ({id}): vale su tutti i tuoi dispositivi.": "It is saved in Home Assistant ({id}): it applies on all your devices.",
    "Al primo salvataggio creo in Home Assistant l'helper {id} (serve un utente amministratore); altrimenti resta su questo dispositivo.": "The first time you save, the helper {id} is created in Home Assistant (an administrator account is needed); otherwise it stays on this device.",
    "Inserisci un prezzo tra {a} e {b}": "Enter a price between {a} and {b}", "Tariffa salvata: {p}": "Tariff saved: {p}", "Tariffa salvata su questo dispositivo": "Tariff saved on this device",
    "Tariffa salvata in Home Assistant: {p}": "Tariff saved in Home Assistant: {p}", "serve un utente amministratore per salvarla in HA": "an administrator account is needed to save it in HA",
    "non sono riuscito a scriverla in HA": "it couldn't be written to HA", "Picco": "Peak", "alle": "at", "Media": "Average", "Linea tratteggiata = consumo di fondo": "Dashed line = baseline usage",
    "Costo giornaliero": "Daily cost", "Consumo giornaliero": "Daily usage", "Storico non disponibile": "History unavailable", "Totale": "Total", "Media al giorno": "Daily average",
    "Calcolato con {p}": "Worked out at {p}", "Aurora Glass v3 · collegata a Home Assistant": "Aurora Glass v3 · connected to Home Assistant",
    /* testi fissi della pagina */
    "Stile": "Style", "Cambia tema chiaro/scuro": "Switch light/dark theme", "Modalità modifica: tocca un pulsante per cambiargli immagine o GIF": "Edit mode: tap a button to change its image or GIF",
    "Fine": "Done", "Tocca scene e luci": "Tap scenes and lights", "Cambia mondo, effetti e ora": "Change world, effects and time", "Modifica le immagini": "Edit the images",
    "Simula intrusione": "Simulate intrusion", "Casa": "Home", "Lunedì 12 ottobre": "Monday 12 October", "Buonasera, Alex": "Good evening, Alex", "Esterno": "Outside",
    "Apri i consumi": "Open energy", "Consumo": "Power", "Aggiornamento in tempo reale": "Live updates", "Scene rapide": "Quick scenes", "un tocco, tutta la casa": "one tap, the whole house",
    "Luci e stanze": "Lights and rooms", "tocca l'immagine per accendere": "tap the image to switch on", "tocca per accendere, tieni premuto per la luminosità": "tap to switch on, hold for brightness", "In casa 23 °C": "Indoors 23 °C", "Temperatura desiderata": "Target temperature",
    "Abbassa": "Lower", "Alza": "Raise", "Modalità": "Mode", "Alette verticali": "Vertical vanes", "Alette orizzontali": "Horizontal vanes", "Preset": "Preset",
    "Sicurezza": "Security", "ALLARME — movimento rilevato in Ingresso": "ALARM — motion detected at the Entrance", "Disattiva": "Disarm", "Centrale allarme": "Alarm panel",
    "Casa libera.": "Nobody is watching.", "Modalità allarme": "Alarm mode", "Fuori casa": "Away", "Porte, finestre e cancello": "Doors, windows and gate", "LIVE": "LIVE",
    "Giardino": "Garden", "Energia": "Energy", "Potenza adesso": "Power now", "Misura generale della casa": "Whole-house meter", "Andamento": "Trend", "Periodo": "Period",
    "3 ore": "3 hours", "24 ore": "24 hours", "7 giorni": "7 days", "Imposta la tariffa dell'energia": "Set the energy tariff", "Tariffa": "Tariff", "ultimi 14 giorni": "last 14 days",
    "Unità": "Unit", "kWh": "kWh", "Elettrodomestici": "Appliances", "consumo adesso e oggi": "power now and today",
    "Aurora Glass v3 · anteprima: non riflette dati reali di un impianto.": "Aurora Glass v3 · preview: not real data from a home.",
    "Navigazione": "Navigation", "Spegni tutto": "All off", "Personalizza lo stile": "Customise the style", "Chiudi": "Close", "Mondo": "World",
    "10 paesaggi animati, tutti con alba, giorno, tramonto e notte": "10 animated landscapes, each with dawn, day, sunset and night",
    "Ora del giorno": "Time of day", "simula cielo e colori": "preview sky and colours", "Simula l'ora del giorno": "Preview the time of day", "Usa l'ora reale": "Use the real time",
    "Meteo ed effetti": "Weather and effects", "si sovrappongono a qualsiasi mondo": "they play over any world", "Anche sullo sfondo della pagina": "On the page background too",
    "Particelle dietro a tutte le card": "Particles behind all the cards", "Effetto su tutta la pagina": "Effect on the whole page", "Sorpresa": "Surprise",
    "Cambia mondo ogni 30 secondi": "Change world every 30 seconds", "Una playlist di paesaggi": "A playlist of landscapes", "Cambia mondo automaticamente": "Change world automatically",
    "Pulsanti": "Buttons", "Immagini e GIF": "Images and GIFs", "Compatti": "Compact", "Modifica le immagini dei pulsanti": "Edit the button images", "Ripristina tutto": "Reset everything",
    "Libreria": "Library", "Puoi anche trascinare un file (PNG, JPG, GIF animata, WebP) sopra un riquadro. Le immagini scelte restano salvate in questo browser.": "You can also drop a file (PNG, JPG, animated GIF, WebP) onto a box. The images you pick are saved in this browser.",
    "Ripristina originale": "Restore original", "Fatto": "Done", "Inserisci il codice": "Enter the code", "Codice allarme": "Alarm code", "Annulla": "Cancel", "Conferma": "Confirm",
    "Costo dell'energia": "Energy cost", "Quanto paghi un kWh in bolletta": "What you pay per kWh on your bill", "Diminuisci": "Decrease", "Prezzo in euro per kWh": "Price per kWh",
    "€ / kWh": "€ / kWh", "Aumenta": "Increase", "Non lo so: calcolalo dalla bolletta": "Not sure? Work it out from your bill", "Totale da pagare": "Total to pay", "es. 84,50": "e.g. 84.50",
    "kWh consumati": "kWh used", "es. 210": "e.g. 210",
    "Dividere il totale per i kWh include anche quota fissa, trasporto e imposte: è il costo reale di ogni kWh che consumi.": "Dividing the total by the kWh also includes standing charges, delivery and taxes: it is the real cost of every kWh you use.",
    "Salva tariffa": "Save tariff",
    /* clima: più climatizzatori, comandi a infrarossi */
    "Climatizzatori": "Air conditioners", "infrarossi": "infrared", "{n} climatizzatori": "{n} air conditioners", "Ultimo comando: {m}": "Last command: {m}",
    "ultimo comando": "last command", "{n}: {t} °C": "{n}: {t} °C",
    "Comandato a infrarossi: Home Assistant ricorda l'ultimo comando inviato, ma non sa se il climatizzatore è davvero acceso. Se lo spegni col telecomando, qui lo stato resta quello di prima.": "Infrared-controlled: Home Assistant remembers the last command it sent, but can't tell whether the unit is really on. If you turn it off with the remote, the state here stays as it was.",
    /* stanze e dispositivi */
    "Stanze e dispositivi": "Rooms and devices", "Cosa mostra la plancia: vale su tutti i tablet e i telefoni": "What the dashboard shows: applies to every tablet and phone",
    "stanze, luci, sensori, clima ed energia": "rooms, lights, sensors, climate and energy", "Sezioni": "Sections", "Salva": "Save", "Scegli": "Choose",
    "Cerca per nome, stanza o entità": "Search by name, room or entity", "Stanze": "Rooms", "Porte e finestre": "Doors and windows", "Temperatura": "Temperature",
    "anche i relè e le prese che accendono una lampada": "relays and plugs that switch a lamp count too", "anche le serrature": "locks too",
    "non trovata": "not found", "non disponibile": "unavailable", "acceso": "on", "spento": "off", "aperta": "open", "chiusa": "closed", "bloccata": "locked",
    "sbloccata": "unlocked", "disattivato": "disarmed", "pronta": "idle",
    "Sembra un elettrodomestico o una presa, non una luce": "Looks like an appliance or a plug, not a light", "Togli {n}": "Remove {n}", "Aggiungi": "Add",
    "questa parte della plancia non compare": "this part of the dashboard is hidden", "Cambia": "Change", "Togli": "Remove",
    "infrarossi: stato presunto": "infrared: assumed state", "si apre con questo": "shown first", "Sposta su": "Move up", "Sposta giù": "Move down",
    "Nessuno: questa parte della plancia non compare": "None: this part of the dashboard is hidden", "{n} luce": "{n} light", "{n} luci": "{n} lights",
    "{n} sensore di movimento": "{n} motion sensor", "{n} sensori di movimento": "{n} motion sensors", "{n} porta o finestra": "{n} door or window",
    "{n} porte e finestre": "{n} doors and windows", "temperatura": "temperature",
    "Tocca una stanza per cambiare nome, immagine, luci e sensori. L'ordine qui è l'ordine nella plancia.": "Tap a room to change its name, image, lights and sensors. The order here is the order on the dashboard.",
    "Senza nome": "Untitled", "da controllare": "check this", "Elimina la stanza": "Delete the room", "Nome": "Name", "area di Home Assistant: {n}": "Home Assistant area: {n}",
    "{n}: sembrano elettrodomestici o prese, non luci. Se è così toglili con la ×: compariranno tra gli elettrodomestici se aggiungi il loro sensore di potenza in Energia.": "{n}: these look like appliances or plugs, not lights. If so, remove them with the ×: they'll show up as appliances once you add their power sensor under Energy.",
    "Aggiungi una stanza": "Add a room", "Con due o più climatizzatori nella plancia compare una riga per passare dall'uno all'altro.": "With two or more air conditioners the dashboard shows a row to switch between them.",
    "Aggiungi un climatizzatore": "Add an air conditioner",
    "Quelli a infrarossi (SwitchBot, Broadlink…) non dicono a Home Assistant se sono accesi: la plancia mostra l’ultimo comando inviato. Se lo stesso climatizzatore ha anche un’integrazione vera (Panasonic, Daikin, LG…), scegli quella.": "Infrared ones (SwitchBot, Broadlink…) don't tell Home Assistant whether they're on: the dashboard shows the last command sent. If the same unit also has a proper integration (Panasonic, Daikin, LG…), pick that one.",
    "Potenza di tutta la casa": "Whole-house power", "in W, attiva la vista Energia": "in W, turns on the Energy view", "Contatore di tutta la casa": "Whole-house meter",
    "in kWh, per oggi, mese, anno e storico": "in kWh, for today, month, year and history", "il sensore di potenza di ognuno: presa smart o relè": "each one's power sensor: smart plug or relay",
    "Meteo": "Weather", "temperatura esterna in alto": "outside temperature at the top", "Telecamere": "Cameras",
    "Cosa accende ogni scena: tutte le altre luci della plancia si spengono. Puoi scegliere anche una scena o uno script di Home Assistant. Una scena vuota non compare.": "What each scene turns on: every other light on the dashboard turns off. You can also pick a Home Assistant scene or script. An empty scene is hidden.",
    "Buonanotte inserisce l'allarme notte": "Good night arms the night alarm", "Esco di casa inserisce l'allarme fuori casa": "Leaving home arms the away alarm",
    "Tocca ancora per eliminare": "Tap again to delete", "Tocca ancora il cestino per eliminare «{n}»": "Tap the bin again to delete “{n}”", "Nuova stanza": "New room",
    "Tocca per aggiungere o togliere, poi Fatto": "Tap to add or remove, then Done", "Tocca quello giusto": "Tap the right one", "già in {n}": "already in {n}",
    "Ce ne sono altre: scrivi qualcosa per cercarle": "There are more: type to search", "Nessuna entità trovata": "No entities found",
    "Se esiste ma non compare, potrebbe essere disattivata: attivala in Impostazioni → Dispositivi e servizi → Entità.": "If it exists but doesn't show up, it may be disabled: enable it in Settings → Devices & services → Entities.",
    "I sensori di System Monitor (CPU, memoria, temperatura, disco) nascono disattivati: per sceglierli qui attivali prima in Impostazioni → Dispositivi e servizi → System Monitor → entità.": "System Monitor sensors (CPU, memory, temperature, disk) are created disabled: to pick them here, first enable them in Settings → Devices & services → System Monitor → entities.",
"{n} scelta": "{n} selected", "{n} scelte": "{n} selected",
    "Scarta le modifiche?": "Discard changes?", "Hai modifiche non salvate: tocca di nuovo per scartarle": "You have unsaved changes: tap again to discard them",
    "Dai un nome a ogni stanza": "Give every room a name", "Salvato: la plancia si aggiorna su tutti i dispositivi": "Saved: the dashboard updates on every device",
    "Non salvato: {e}": "Not saved: {e}", "Non riesco a leggere la configurazione: {e}": "Can't read the configuration: {e}", "Stanze e dispositivi salvati": "Rooms and devices saved",
    "{n}: sembra un elettrodomestico o una presa, non una luce. Se è così toglilo con la ×: comparirà tra gli elettrodomestici se aggiungi il suo sensore di potenza in Energia.": "{n}: this looks like an appliance or a plug, not a light. If so, remove it with the ×: it'll show up as an appliance once you add its power sensor under Energy.",
    "freddo": "cooling", "caldo": "heating", "deumidifica": "dry", "ventola": "fan only", "automatico": "auto",
    "Guida e installazione": "How to install it", "Guida completa e installazione": "Full guide and install",
    /* robot, giardino, meteo, server e nuove funzioni */
    "Taglia": "Mow", "Taglia l'erba": "Mowing", "In attesa": "Waiting", "Robot di casa": "Home robots", "Zona {n}: elettrovalvola": "Zone {n}: valve", "Zona {n}: umidità terreno": "Zone {n}: soil moisture", "es. irrigazione prato": "e.g. lawn irrigation",
    "Aggiungi tutti i robot che hai: aspirapolvere, lavapavimenti e tagliaerba. Con più di uno nella plancia compare una riga per passare dall'uno all'altro.": "Add every robot you have: vacuum, mop and lawn mower. With more than one, a row appears to switch between them.",
    "Ogni zona è un'elettrovalvola (interruttore o valvola di Home Assistant) con, se vuoi, uno o più sensori di umidità del terreno. Le zone senza elettrovalvola né sensore non compaiono. Il nome della zona è quello dell'elettrovalvola.": "Each zone is a valve (a Home Assistant switch or valve) with, if you like, one or more soil moisture sensors. Zones with neither valve nor sensor are hidden. The zone name is the valve's name.",
    "Robot Aspirapolvere": "Robot vacuum", "In pulizia": "Cleaning", "In carica": "Charging", "In pausa": "Paused", "Alla base": "Docked", "Ritorno alla base": "Returning to dock", "Pulisci": "Clean", "Base": "Dock", "Robot": "Robot",
    "Giardino & Irrigazione": "Garden & Irrigation", "Zone smart": "Smart zones", "Umidità suolo": "Soil moisture", "Inattivo": "Idle", "Irrigazione attiva": "Watering active",
    "Stazione Meteo": "Weather Station", "Vento": "Wind", "Pioggia oggi": "Rain today", "Indice UV": "UV Index", "Pressione": "Pressure", "Fulmini": "Lightning", "{n} colpi": "{n} strikes", "Ultimo fulmine a {d} km": "Last strike at {d} km", "Nessun fulmine recente": "No recent strikes",
    "Infrastruttura & Gruppo di Continuità": "Infrastructure & UPS", "Server": "Server", "UPS": "UPS", "Alimentazione da rete": "Grid power", "Alimentazione a batteria": "Battery power", "Autonomia": "Runtime", "Carico": "Load",
    "Sanificazione": "Sanitisation", "Sanificazione consigliata": "Sanitisation recommended", "{n} kWh questo mese": "{n} kWh this month", "Sanificazione: {c}/{l}": "Sanitisation: {c}/{l}", "Cicli completati: {n}": "Completed cycles: {n}",
    "Luce": "Light", "Sirena": "Siren", "Icone MDI": "MDI Icons", "Cronotermostato": "Thermostat", "Termostato": "Thermostat",
    /* 3.8.2 · testi della 3.8.0 rimasti senza traduzione */
    "Scena personalizzata": "Custom scene", "Stile clima: {s}": "Climate style: {s}", "Modello robot impostato: {m}": "Robot model set: {m}", "Batteria": "Battery",
    "Rientro alla base": "Returning to dock", "Errore": "Error", "Rete Online": "Grid online", "Su Batteria!": "On battery!", "Tocca per azzerare il contatore": "Tap to reset the counter",
    "ripristinato": "reset", "Server & UPS": "Server & UPS", "Tipo / Modello di Robot": "Robot type / model", "es. vacuum.roborock_saros_10r": "e.g. vacuum.roborock_saros_10r",
    "Sensore Vento": "Wind sensor", "velocità vento km/h": "wind speed km/h", "Sensore Pioggia": "Rain sensor", "pioggia mm o mm/h": "rain mm or mm/h", "indice raggi ultravioletti": "ultraviolet index",
    "Pressione atmosferica": "Air pressure", "pressione in hPa": "pressure in hPa", "Distanza fulmini": "Lightning distance", "km dal temporale": "km from the storm", "Scariche fulmini": "Lightning strikes", "numero colpi rilevati": "number of strikes detected",
    "Monitoraggio hardware del server Home Assistant (Mini PC) e del gruppo di continuità (UPS tramite NUT).": "Hardware monitoring of the Home Assistant server (mini PC) and of the UPS (via NUT).",
    "Server Home Assistant (Mini PC)": "Home Assistant server (mini PC)", "Utilizzo CPU": "CPU usage", "percentuale %": "percentage %", "Memoria RAM": "RAM", "Temperatura CPU": "CPU temperature", "gradi °C": "degrees °C",
    "Utilizzo Disco": "Disk usage", "Gruppo di Continuità (UPS NUT)": "UPS (NUT)", "Livello Batteria UPS": "UPS battery level", "Carico UPS": "UPS load", "percentuale % o W": "percentage % or W",
    "Autonomia Residua": "Remaining runtime", "minuti rimanenti": "minutes left", "Stato Linea UPS": "UPS line status", "Online / Su batteria": "Online / On battery", "Volt V": "Volts V",
    "Stile Clima & Riscaldamento": "Climate & heating style", "Modello Robot": "Robot model", "Tagliaerba": "Lawn mower", "Pausa": "Pause", "Domani": "Tomorrow", "Previsione meteo del giorno…": "Today's weather…",
    "Apri dettagli stazione meteo": "Open weather station details", "Comandi robot": "Robot controls", "Avvia o riprendi pulizia": "Start or resume cleaning", "Metti in pausa": "Pause", "Torna alla base di ricarica": "Return to the charging dock", "Carico W": "Load W",
    /* 3.8.2 · allarme e altre centrali */
    "Armato · In casa": "Armed · Home", "Porte e finestre sorvegliate mentre sei in casa.": "Doors and windows watched while you are home.", "Allarme in casa": "Alarm home",
    "Armato · Vacanza": "Armed · Vacation", "Tutta la casa è sorvegliata finché sei via.": "The whole house is watched while you are away.", "Allarme vacanza": "Alarm vacation",
    "Armato · Personalizzato": "Armed · Custom", "Armato con le zone escluse che hai scelto.": "Armed with the zones you chose to bypass.", "Allarme personalizzato": "Alarm custom",
    "In casa": "Home", "Vacanza": "Vacation", "Standby": "Standby", "Telecamere giardino": "Garden cameras", "Modalità telecamere e altre centrali": "Camera modes and other alarm panels",
    "i tasti seguono le modalità che la centrale sa fare: In casa, Notte, Fuori casa": "the buttons follow the modes the panel supports: Home, Night, Away",
    "es. Arlo, Blink: Fuori casa, In casa, Standby": "e.g. Arlo, Blink: Away, Home, Standby",
    /* 3.8.2 · telecamere */
    "Faretto": "Spotlight", "Faretto acceso": "Spotlight on", "Faretto spento": "Spotlight off", "Foto": "Photo", "Salva una foto": "Save a photo", "Batteria {p}": "Battery {p}",
    "Tocca ancora Sirena per farla suonare": "Tap Siren again to sound it", "Nessuna immagine da salvare": "No image to save", "Foto scaricata": "Photo downloaded", "Scatto la foto…": "Taking the photo…",
    "Foto salvata in Media › aurora_glass": "Photo saved in Media › aurora_glass", "Foto salvata in Media › {f}": "Photo saved in Media › {f}", "Foto non salvata ({e}): la scarico dall'anteprima": "Photo not saved ({e}): downloading the preview instead",
    "Faretto, sirena e batteria di ogni telecamera vengono trovati da soli tra le entità dello stesso dispositivo. Il tasto Foto salva l'immagine in Media › aurora_glass.": "Each camera's spotlight, siren and battery are found automatically among the entities of the same device. The Photo button saves the image in Media › aurora_glass.",
    /* 3.8.2 · irrigazione */
    "Zona": "Zone", "Zona Prato": "Lawn zone", "Zona Siepe": "Hedge zone", "Irriga": "Water", "Ferma l'irrigazione": "Stop watering", "In irrigazione": "Watering", "In irrigazione · {t}": "Watering · {t}",
    /* 3.9.0 · tapparelle e tende */
    "Tapparella salotto": "Living room shutter", "Tenda camera": "Bedroom curtain", "Si apre…": "Opening…", "Si chiude…": "Closing…",
    "Aperta · {p}%": "Open · {p}%", "Aperto · {p}%": "Open · {p}%", "Posizione di {n}": "Position of {n}",
    "Apri {n}": "Open {n}", "Ferma {n}": "Stop {n}", "Chiudi {n}": "Close {n}", "Apri": "Open", "Ferma": "Stop",
    "Tapparelle e tende": "Covers", "anche persiane, tende da sole e gruppi di tapparelle": "shutters, blinds, curtains, awnings and cover groups",
    "{n} tapparella": "{n} cover", "{n} tapparelle": "{n} covers",
    "Chiusura in corso: Home Assistant riprova finché la valvola non si chiude": "Closing: Home Assistant keeps retrying until the valve is closed",
    "Non disponibile · da chiudere": "Unavailable · to be closed", "Chiusura in corso…": "Closing…",
    "Irrigazione spenta": "Watering stopped","Durata": "Duration", "{n} min": "{n} min", "Durata dell'irrigazione in minuti": "Watering time in minutes", "Umidità terreno": "Soil moisture",
    "Irrigazione avviata: si ferma alle {t}": "Watering started: stops at {t}", "Irrigazione avviata: si ferma da sola alle {t}": "Watering started: stops by itself at {t}",
    "Irrigazione avviata: si ferma alle {t} se la plancia resta aperta": "Watering started: stops at {t} if the dashboard stays open",
    "Nella plancia ogni zona ha un cursore con la durata: Home Assistant chiude l'elettrovalvola da solo allo scadere, anche con la plancia chiusa.": "On the dashboard each zone has a duration slider: Home Assistant closes the valve by itself when time is up, even with the dashboard closed.",
    /* 3.8.2 · meteo e stazione meteo */
    "Temperatura esterna": "Outdoor temperature", "Umidità esterna": "Outdoor humidity", "Temperatura interna": "Indoor temperature", "Umidità interna": "Indoor humidity",
    "Raffica": "Gust", "raffica massima km/h": "max gust km/h", "colpi": "strikes", "All'esterno": "Outdoors", "Dentro casa": "Indoors", "tocca un valore per lo storico": "tap a value for its history", "dati di esempio": "sample data",
    "Apri i dati della stazione meteo": "Open the weather station data", "Apri il meteo": "Open the weather", "Pomeriggio con nubi sparse e schiarite. Vento moderato e clima mite.": "Afternoon with scattered clouds and sunny spells. Moderate wind and mild weather.",
    "previsioni di oggi e domani e temperatura esterna in alto": "today's and tomorrow's forecast and the outdoor temperature at the top", "Frase del meteo (AI)": "Weather sentence (AI)",
    "sensore, input_text o text con la frase da mostrare": "sensor, input_text or text holding the sentence to show", "Stazione Meteo (es. Ecowitt, Netatmo)": "Weather station (e.g. Ecowitt, Netatmo)",
    "si apre toccando la temperatura in alto": "opens when you tap the temperature at the top", "se c'è, sostituisce quella del servizio meteo": "if set, it replaces the weather service's one", "es. la console della stazione": "e.g. the station's console",
    /* 3.8.2 · batterie */
    "Batterie": "Batteries", "dalla più scarica": "lowest first", "Mostra tutte": "Show all", "Mostra tutte ({n})": "Show all ({n})", "Mostra meno": "Show less", "Scarica": "Low", "OK": "OK",
    "{n} da cambiare": "{n} to replace", "{n} da cambiare o ricaricare": "{n} to replace or recharge", "{n} dispositivi, dalla più scarica": "{n} devices, lowest first",
    "Sensore porta ingresso": "Front door sensor", "Telecamera giardino": "Garden camera", "Sensore movimento": "Motion sensor", "Termometro camera": "Bedroom thermometer", "Telecomando": "Remote",
    /* 3.8.2 · colori ed effetti */
    "Colori ed effetti": "Colours and effects", "Colori ed effetti di {n}": "Colours and effects of {n}", "Colore": "Colour", "Scegli un altro colore": "Pick another colour", "Bianco": "White",
    "Luminosità": "Brightness", "Effetti": "Effects", "Altre impostazioni": "More settings", "Calda": "Warm", "Naturale": "Neutral", "Fredda": "Cool",
    "Spenta: scegli un colore per accenderla": "Off: pick a colour to turn it on", "Colore impostato": "Colour set", "Bianco {n}": "White: {n}", "Luminosità {p}%": "Brightness {p}%", "Effetto: {n}": "Effect: {n}"
  };
  var DICT = { en: EN };

  /* "auto" o vuoto: la lingua di Home Assistant (o del browser); tutto ciò che non è italiano diventa inglese */
  function pick(lang) {
    var l = String(lang || "").toLowerCase();
    if (!l || l === "auto") l = (document.documentElement.lang || navigator.language || "it").toLowerCase();
    return l.indexOf("it") === 0 ? "it" : "en";
  }

  g.AuroraI18n = {
    pick: pick,
    dict: DICT,
    make: function (lang) {
      var code = pick(lang), D = DICT[code] || null;
      function T(s, v) {
        var r = D && D[s] !== undefined ? D[s] : s;
        if (v) r = r.replace(/\{(\w+)\}/g, function (m, k) { return v[k] !== undefined && v[k] !== null ? v[k] : m; });
        return r;
      }
      T.lang = code;
      T.loc = code === "it" ? "it-IT" : "en-GB";
      /* traduce i testi fissi già presenti nella pagina (nodi di testo e attributi) */
      T.dom = function (root) {
        if (!D) return;
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
        while ((n = w.nextNode())) list.push(n);
        list.forEach(function (t) {
          var p = t.parentNode && t.parentNode.nodeName;
          if (p === "STYLE" || p === "SCRIPT") return;
          var raw = t.nodeValue, key = raw.replace(/\s+/g, " ").trim();
          if (key && D[key] !== undefined) t.nodeValue = raw.replace(raw.trim(), D[key]);
        });
        var all = root.querySelectorAll ? root.querySelectorAll("[aria-label],[title],[placeholder]") : [];
        Array.prototype.forEach.call(all, function (e) {
          ["aria-label", "title", "placeholder"].forEach(function (a) { var v = e.getAttribute(a); if (v && D[v] !== undefined) e.setAttribute(a, D[v]); });
        });
      };
      return T;
    }
  };
})(window);

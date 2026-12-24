# Aurora Glass — plancia animata per Home Assistant, con installazione guidata

🇬🇧 [Read in English](README.md)

![Aurora Glass](https://raw.githubusercontent.com/lucalux00/aurora-glass/main/docs/dashboard-casa-notte-intera.webp)

Una plancia viva: cielo, sole, luna e le finestre della casetta seguono l'ora vera, dieci mondi animati, undici effetti meteo, pulsanti fatti di immagini e GIF, allarme, clima, telecamere e una vista energia con i costi calcolati dalla tua tariffa.

La aggiungi dal **Marketplace** di Home Assistant (o da HACS sulle versioni più vecchie) e una **procedura guidata** crea la plancia al posto tuo: trova le stanze dalle aree di Home Assistant, ti fa scegliere i nomi e aggiunge la plancia alla **barra laterale**. Niente YAML. In italiano e in inglese.

- **Demo dal vivo (senza installare):** [provala nel browser](https://domotikpro.it/aurora-glass-v3-demo/index.html?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass&utm_content=demo)
- **Guida completa:** [domotikpro.it/progetti/aurora-glass-v3](https://domotikpro.it/progetti/aurora-glass-v3?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass&utm_content=guide)

## Installazione
**Home Assistant 2026.11 o più recente** (HACS ora è integrato e si chiama Marketplace):
1. **Impostazioni → Marketplace** → pulsante in alto a destra per aggiungere da link (*Add from link*) → scrivi `https://github.com/lucalux00/aurora-glass` → **Aggiungi**. La prima volta il Marketplace chiede di collegare GitHub (accesso dal sito di GitHub, solo lettura, nessuna password in Home Assistant). Se chiede il tipo, scegli **Integrazione**.
2. Apri **Aurora Glass** nell'elenco → **Installa**. La procedura guidata parte subito, senza riavviare. (Se non parte: **Impostazioni → Dispositivi e servizi → Aggiungi integrazione → Aurora Glass**.)

**Versioni più vecchie, con HACS:**
1. **HACS** → ⋮ → *Archivi digitali personalizzati* → aggiungi `https://github.com/lucalux00/aurora-glass`, tipo **Integrazione** → cerca **Aurora Glass** → *Scarica*.
2. **Riavvia** Home Assistant.
3. Home Assistant trova Aurora Glass da solo: in **Impostazioni → Dispositivi e servizi** compare tra le integrazioni rilevate → **Aggiungi**. (Oppure *Aggiungi integrazione* → *Aurora Glass*.)

L'avevi già installata con HACS? Con l'aggiornamento alla 2026.11 passa da sola al Marketplace: non devi fare niente e gli aggiornamenti continuano ad arrivare (li trovi in **Impostazioni → Aggiornamenti**).

**La procedura:**
- **La tua plancia** — nome nella barra laterale, icona, lingua (automatica, italiano, inglese).
- **Stanze** — le aree con delle luci sono già selezionate. Per ogni stanza scrivi il nome che vuoi e controlla luci, sensori di movimento, porte/finestre/serrature, rilevatori di fumo e gas e temperatura (già compilati). Puoi aggiungere anche stanze senza area.
- **Luci senza stanza** — le luci e i relè (Shelly, Sonoff…) che non sono in nessuna area sono in un'unica schermata, già messi nella stanza giusta in base al nome («Lampadario cucina» → Cucina). Controlli, sistemi, fatto: anche con 10 stanze. Se vuoi, finiscono anche nelle aree di Home Assistant.
- **La tua casa** — centrale allarme, meteo, climatizzatore, potenza (W) ed energia (kWh) della casa, telecamere, valuta. Se lasci vuoto un campo, quella parte non compare.
- **Scene rapide** — cosa accendono *Buongiorno*, *Cinema* e *Cena* (luci, oppure una scena o uno script).

A sinistra compare la nuova voce. Fatto.

Per cambiare qualcosa dopo basta la plancia: **Stanze e dispositivi** (o *Modifica* accanto a ogni sezione, solo per gli amministratori) per rinominare le stanze, cambiare immagine, aggiungere o togliere luci, sensori, climatizzatori ed elettrodomestici. Le stesse scelte sono anche in **Impostazioni → Dispositivi e servizi → Aurora Glass → Configura**. Ti serve una seconda plancia (per esempio per il tablet a muro)? *Aggiungi servizio*.

Senza Marketplace né HACS: copia `custom_components/aurora_glass` nella cartella di configurazione e riavvia. Il [pacchetto da scaricare](https://domotikpro.it/progetti/aurora-glass-v3?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass&utm_content=package) contiene anche la cartella `italiano/` con la guida passo passo e gli esempi YAML per l'installazione a mano (e la cartella `english/`).

## Cosa fa
- 10 mondi animati e 11 effetti meteo (pioggia, neve, temporale, lucciole, petali, fuochi d'artificio…)
- Cielo e colori seguono l'ora del giorno
- Le tue stanze con i tuoi nomi: quante stanze e luci hai
- Le luci dimmerabili mostrano la luminosità sul pulsante («Accesa · 60%» e una barretta del livello); un tocco accende o spegne, tenendo premuto si apre la finestra di Home Assistant con luminosità e colore
- 52 immagini e GIF pronte per i pulsanti, modificabili dalla plancia
- Allarme con codice, telecamere con diretta
- Rilevatori di fumo, gas e monossido in ogni stanza, anche quelli fatti con un ESP32: quando uno scatta compare un avviso rosso in ogni pagina, con il nome del rilevatore. Se un rilevatore non risponde, la plancia lo dice. L'avviso si vede solo sulla plancia: non sostituisce un rilevatore certificato con la sirena, e per ricevere una notifica sul telefono serve un'automazione di Home Assistant
- Clima per uno o più climatizzatori (una riga per passare dall'uno all'altro); quelli a infrarossi (SwitchBot, Broadlink…) compaiono come "ultimo comando", perché Home Assistant non può sapere se sono davvero accesi
- Barra in alto da toccare: le luci accese (tocchi una luce e si spegne) e le stanze con movimento, con l'ultima volta che ogni sensore ha visto qualcuno
- Tapparelle in ogni stanza (tapparelle, veneziane, tende, tende da sole, basculanti, gruppi di tapparelle): apri, ferma e chiudi con stato e posizione («Aperta · 60%»); toccando il nome scegli la posizione esatta. Trovate da sole nell'area della stanza, o scelte da «Stanze e dispositivi»
- Giardino: fino a 4 zone di irrigazione con il cursore della durata e uno o più sensori di umidità del terreno per zona. La valvola si chiude da sola allo scadere, anche a plancia chiusa o dopo un riavvio; se la valvola non risponde, Home Assistant riprova finché non risulta chiusa e mostra una notifica
- Robot aspirapolvere e tagliaerba, stazione meteo, server di Home Assistant e gruppo di continuità (NUT), scelti da «Stanze e dispositivi» nella plancia
- Vista Energia: potenza in tempo reale, kWh di oggi / ieri / mese / anno (calcolati dallo storico del contatore, senza sensori in più, anche se Home Assistant ha azzerato le statistiche del contatore) e costi = kWh × la tua tariffa; elettrodomestici con i loro sensori di potenza
- Tariffa unica, a due fasce (F1 e F23), a tre fasce (F1, F2 e F3) oppure letta da un sensore con il prezzo del momento. Con le fasce vedi quanto consumi e quanto spendi in ognuna: oggi, questo mese, il mese scorso e quest'anno. Le fasce sono quelle italiane dell'ARERA, festivi compresi
- Italiano e inglese; in automatico segue la lingua di ogni utente
- **Privacy:** tutto in locale. L'unica richiesta esterna sono i font Google (Manrope, Sora).

## Pacchetti facoltativi
Funzioni in più da aggiungere e togliere quando vuoi: **Impostazioni → Dispositivi e servizi → Aurora Glass → Configura → Pacchetti**. Spunta per scaricare e attivare, togli la spunta per rimuovere, poi ricarica la pagina del browser. Non viene scaricato niente finché non spunti qualcosa, e Aurora Glass funziona uguale anche senza pacchetti.

- **Regia**: pad delle scene animati, dissolvenza A ⇄ B tra due scene, REC per salvare le luci come nuovo pad, luminosità e colore per stanza. [Provala dal vivo](https://domotikpro.it/aurora-glass-pacchetti-demo/index.html?vista=regia&utm_source=github&utm_medium=readme&utm_campaign=aurora-glass-pacchetti)

Elenco e file dei pacchetti arrivano da [domotikpro.it](https://domotikpro.it/progetti/aurora-glass-pacchetti?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass-pacchetti); ogni file viene controllato con lo SHA-256 dell'elenco prima di installarlo. Nessun dato della tua casa viene inviato.

**Pacchetti con chiave** (dalla 3.7.0): i pacchetti in più (temi Atelier, salvaschermo Cornice, mondi italiani, feste dell'anno, icone vive) sono un regalo per chi si iscrive alla newsletter di DomotikPro. Ti iscrivi dalla [pagina dei pacchetti](https://domotikpro.it/progetti/aurora-glass-pacchetti) e la chiave arriva nella mail di benvenuto; la incolli in **Configura → Chiavi di licenza** e poi spunti i pacchetti in Pacchetti. Aurora Glass resta gratis e open source. A domotikpro.it arrivano solo la chiave e un'impronta anonima dell'installazione, mai i dati della casa.

## La scheda nelle tue plance
L'integrazione carica la scheda ovunque, quindi puoi usarla in qualsiasi plancia (meglio in una vista a pannello):

```yaml
type: custom:aurora-glass-card
language: it
rooms:
  - name: Soggiorno
    lights: [light.soggiorno, light.lampada_divano]
    motion: binary_sensor.soggiorno_movimento
    openings: [binary_sensor.porta_ingresso]
    temperature: sensor.soggiorno_temperatura
  - name: Cucina
    lights: [light.cucina]
    smoke: binary_sensor.fumo_cucina
garden:
  zones:
    - name: Prato
      switch: switch.irrigazione_prato
      moisture: [sensor.umidita_prato_nord, sensor.umidita_prato_sud]
entities:
  alarm: alarm_control_panel.allarme
  weather: weather.forecast_home
  energy:
    power: sensor.potenza_casa
    energyTotal: sensor.energia_totale
    tariff: { f1: 0.29, f2: 0.27, f3: 0.24 }   # facoltativo: prezzi al kWh per fascia
```

Tutte le opzioni sono in [`package/italiano/scheda-esempio.yaml`](package/italiano/scheda-esempio.yaml).

## Sensori fatti con ESP32 (ESPHome)
Aurora Glass riconosce un sensore dalla sua *classe*. Con ESPHome la scrivi tu, con `device_class`:

```yaml
binary_sensor:
  - platform: gpio            # rilevatore con uscita digitale
    pin: GPIO13               # il piedino che usi tu
    name: Fumo cucina
    device_class: smoke
```

| Cosa misura | `device_class` | Dove compare |
|---|---|---|
| Fumo, gas, monossido | `smoke`, `gas`, `carbon_monoxide` | Rilevatori della stanza, con l'avviso rosso |
| Movimento, presenza (radar) | `motion`, `occupancy`, `presence` | Movimento della stanza |
| Porte e finestre | `door`, `window`, `garage_door`, `opening` | Porte e finestre della stanza |

Con un sensore analogico (per esempio un MQ-2) usa `platform: analog_threshold`, con `sensor_id` e la soglia che hai misurato tu. Se il sensore non ha una classe lo puoi scegliere lo stesso: **Stanze e dispositivi** → la stanza → aggiungi un rilevatore, un sensore di movimento o una porta, sotto *Sensori senza tipo*.

## Se qualcosa non va
- *La voce non compare dopo la procedura* — ricarica la pagina (Ctrl+F5).
- *Luci grigie* — il dispositivo è offline o l'entità è stata tolta: *Configura → Stanze*.
- *Costi a zero* — nella vista Energia tocca la barra *Tariffa* e scrivi quanto paghi un kWh.
- *Tariffa a fasce* — tocca la barra *Tariffa* → *Ho una tariffa a fasce o variabile*. La scelta si salva in Home Assistant e vale per tutti i dispositivi: serve un utente amministratore.
- *Il mio sensore dice solo F1, F2 o F3* — scegli *Tre fasce* e scrivi i prezzi: la fascia la calcola Aurora Glass. *Da un sensore* serve per i sensori che danno un prezzo (€/kWh, ct/kWh, €/MWh).

## Rimuovere
Impostazioni → Dispositivi e servizi → Aurora Glass → Elimina, poi disinstallala dal Marketplace (o da HACS).

## Sostieni Aurora Glass
Aurora Glass è gratis e resterà gratis. La sviluppo nel tempo libero e provo ogni versione sul mio Home Assistant. Se ti è utile:

- ⭐ **Metti una stella a questo repository**: è gratis e aiuta altre persone a trovarlo.
- ☕ **[Offrimi un caffè su Ko-fi](https://ko-fi.com/domotikpro)**: una volta sola o ogni mese, con carta o PayPal.

I contributi sono volontari: Aurora Glass è uguale per tutti.

## Licenza
[GPL-3.0](LICENSE). Puoi usarla, studiarla, modificarla e condividerla, anche a scopo commerciale, purché ogni versione modificata che distribuisci resti GPL-3.0, abbia il codice sorgente e mantenga la nota originale: © 2026 DomotikPro.it (Luca Pinelli).

Il nome "Aurora Glass" e il marchio DomotikPro.it non sono coperti dalla licenza: una versione modificata deve usare un nome diverso.

---
Fatta da [DomotikPro.it](https://domotikpro.it/?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass&utm_content=footer) — guide pratiche per una casa smart che funziona.

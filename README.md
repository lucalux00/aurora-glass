# Aurora Glass — animated dashboard for Home Assistant, with a setup wizard

🇮🇹 [Leggi in italiano](README.it.md)

![Aurora Glass in English](https://raw.githubusercontent.com/lucalux00/aurora-glass/main/docs/aurora-glass-english.gif)

A living dashboard: the sky, sun, moon and the windows of the little house follow the real time of day, ten animated worlds, eleven weather effects, buttons made of images and GIFs, alarm, climate, cameras and an energy view with costs from your own tariff.

Add it from the Home Assistant **Marketplace** (or HACS on older versions) and a **wizard** builds the dashboard for you: it finds your rooms from your Home Assistant areas, lets you rename them, and adds the dashboard to the **sidebar**. No YAML. English and Italian.

- **Live demo (no install):** [try it in your browser](https://domotikpro.it/aurora-glass-v3-demo/index.html?lang=en&utm_source=github&utm_medium=readme&utm_campaign=aurora-glass&utm_content=demo)
- **Guide (Italian):** [domotikpro.it/progetti/aurora-glass-v3](https://domotikpro.it/progetti/aurora-glass-v3?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass&utm_content=guide)

| The wizard | One room at a time |
|---|---|
| ![Name and language](https://raw.githubusercontent.com/lucalux00/aurora-glass/main/docs/wizard-dashboard.webp) | ![Room](https://raw.githubusercontent.com/lucalux00/aurora-glass/main/docs/wizard-room.webp) |

## Install
**Home Assistant 2026.11 or newer** (HACS is now built in as the Marketplace):
1. **Settings → Marketplace** → *Add from link* (upper-right corner) → enter `https://github.com/lucalux00/aurora-glass` → **Add**. The first time, the Marketplace asks you to connect GitHub (device sign-in on github.com, read-only, no password in Home Assistant). If it asks for the type, choose **Integration**.
2. Open **Aurora Glass** in the list → **Install**. The setup wizard opens right away, no restart needed. (If it doesn't: **Settings → Devices & services → Add integration → Aurora Glass**.)

**Older versions, with HACS:**
1. **HACS** → ⋮ → *Custom repositories* → add `https://github.com/lucalux00/aurora-glass`, type **Integration** → search **Aurora Glass** → *Download*.
2. **Restart** Home Assistant.
3. Home Assistant finds Aurora Glass by itself: open **Settings → Devices & services**, it is listed as *Discovered* → **Add**. (Or *Add integration* → *Aurora Glass*.)

Already installed it with HACS? Updating to 2026.11 moves it to the Marketplace by itself: nothing to do, updates keep coming (they show up in **Settings → Updates**).

**The wizard:**
- **Your dashboard** — sidebar name, icon, language (automatic, English, Italian).
- **Rooms** — the areas that have lights are already selected. For each room type the name you want and check lights, motion sensors, doors/windows/locks, smoke and gas detectors and temperature (pre-filled). Rooms without an area can be added too.
- **Lights without a room** — lights and relays (Shelly, Sonoff…) that are in no area are listed on one screen, already placed in the right room from their names ("Kitchen ceiling" → Kitchen). Check, adjust, done — even with 10 rooms. Optionally put them in those Home Assistant areas too.
- **Your home** — alarm panel, weather, air conditioner, whole-house power (W) and energy (kWh), cameras, currency. Leave a field empty to hide that part.
- **Quick scenes** — what *Good morning*, *Cinema* and *Dinner* turn on (lights, or a scene/script).

The new entry appears in the sidebar. Done.

Change anything later right from the dashboard: **Rooms and devices** (or *Edit* next to each section, admins only) lets you rename rooms, change the image, add or remove lights, sensors, air conditioners and appliances. The same choices are also in **Settings → Devices & services → Aurora Glass → Configure**. Want a second dashboard (e.g. for a wall tablet)? *Add service*.

Without Marketplace or HACS: copy `custom_components/aurora_glass` into your config folder and restart. The [download package](https://domotikpro.it/progetti/aurora-glass-v3?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass&utm_content=package) also contains an `english/` folder with a step-by-step guide and YAML examples for a manual install.

## Features
- 10 animated worlds and 11 weather effects (rain, snow, storm, fireflies, petals, fireworks…)
- Sky and colours follow the real time of day
- Your rooms, your names: as many rooms and lights as you have
- Dimmable lights show their brightness on the button ("On · 60%" and a thin level bar); tap to switch, press and hold for the Home Assistant dialog with brightness and color
- 52 ready-made button images and GIFs (lights, scenes, sensors, alarm, climate), editable from the dashboard
- Alarm panel with code, cameras with live view
- Smoke, gas and carbon monoxide detectors in each room, home-made ESP32 ones included: when one goes off, a red warning with its name appears on every page. If a detector stops answering, the dashboard says so. The warning is only on the dashboard: it does not replace a certified detector with its own siren, and a notification on your phone needs a Home Assistant automation
- Climate control for one or more air conditioners (a row to switch between them); infrared ones (SwitchBot, Broadlink…) are shown as "last command", because Home Assistant can't know if they are really on
- Top bar you can tap: the lights that are on (tap one to turn it off) and the rooms with motion, with when each sensor last saw someone
- Covers in each room (shutters, blinds, curtains, awnings, garage doors, cover groups): open, stop and close with the state and position ("Open · 60%"); tap the name for the exact position. Found automatically in the room's area, or chosen in "Rooms and devices"
- Garden: up to 4 watering zones with a duration slider and one or more soil moisture sensors per zone. The valve closes by itself when time is up, even with the dashboard closed or after a restart; if the valve doesn't answer, Home Assistant keeps retrying until it reports closed and shows a notification
- Robot vacuums and mowers, weather station, Home Assistant server and UPS (NUT) panels, chosen from "Rooms & devices" on the dashboard
- Energy view: live power, kWh today / yesterday / month / year (worked out from your meter's history, no extra sensors needed, even if Home Assistant reset the meter's statistics) and costs = kWh × your tariff; appliances with their power sensors
- Single rate, two bands (F1 and F23), three bands (F1, F2 and F3), or the price read from a sensor. With bands you see how much you use and spend in each one: today, this month, last month and this year. The bands are the Italian ones set by ARERA, public holidays included; anywhere else use a sensor that gives the current price
- English and Italian; automatic mode follows each user's language
- **Privacy:** everything runs locally. The only external request is Google Fonts (Manrope, Sora).

## Optional packs
Extra features you can add and remove whenever you like: **Settings → Devices & services → Aurora Glass → Configure → Packs**. Tick a pack to download and enable it, untick it to remove it, then reload the browser page. Nothing is downloaded unless you tick it, and Aurora Glass works the same without packs.

- **Mixer** (*Regia*): animated scene pads, A ⇄ B fade between two scenes, REC to save your lights as a new pad, brightness and color per room. [Try it live](https://domotikpro.it/aurora-glass-pacchetti-demo/index.html?vista=regia&lang=en&utm_source=github&utm_medium=readme&utm_campaign=aurora-glass-pacchetti)

The pack list and files come from [domotikpro.it](https://domotikpro.it/progetti/aurora-glass-pacchetti?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass-pacchetti); every file is checked against the SHA-256 in the list before it is installed. No data about your home is sent.

**Packs with a key** (from 3.7.0): the extra packs (Atelier themes, Frame screensaver, Italian worlds, Holidays, Living icons) are a free gift for DomotikPro newsletter subscribers. Sign up on the [packs page](https://domotikpro.it/progetti/aurora-glass-pacchetti) and the key arrives in the welcome email; paste it in **Configure → License keys**, then tick the packs under Packs. Aurora Glass stays free and open source. Only the key and an anonymous fingerprint of the installation are sent to domotikpro.it (never your home's data).

## Use the card in your own dashboards
The integration also loads the card everywhere, so you can use it in any dashboard (panel view recommended):

```yaml
type: custom:aurora-glass-card
language: en
rooms:
  - name: Living room
    lights: [light.living_room, light.sofa_lamp]
    motion: binary_sensor.living_room_motion
    openings: [binary_sensor.front_door]
    temperature: sensor.living_room_temperature
  - name: Kitchen
    lights: [light.kitchen]
    smoke: binary_sensor.kitchen_smoke
garden:
  zones:
    - name: Lawn
      switch: switch.lawn_irrigation
      moisture: [sensor.lawn_moisture_north, sensor.lawn_moisture_south]
entities:
  alarm: alarm_control_panel.home
  weather: weather.forecast_home
  energy:
    power: sensor.house_power
    energyTotal: sensor.house_energy
    tariff: { entity: sensor.energy_price }   # optional: price per kWh right now
```

Every option is in [`package/english/card-example.yaml`](package/english/card-example.yaml).

## ESP32 sensors (ESPHome)
Aurora Glass recognises a sensor from its *class*. With ESPHome you set it yourself, with `device_class`:

```yaml
binary_sensor:
  - platform: gpio            # detector with a digital output
    pin: GPIO13               # the pin you use
    name: Kitchen smoke
    device_class: smoke
```

| What it measures | `device_class` | Where it appears |
|---|---|---|
| Smoke, gas, carbon monoxide | `smoke`, `gas`, `carbon_monoxide` | The room's detectors, with the red warning |
| Motion, presence (radar) | `motion`, `occupancy`, `presence` | The room's motion |
| Doors and windows | `door`, `window`, `garage_door`, `opening` | The room's doors and windows |

With an analog sensor (an MQ-2, for example) use `platform: analog_threshold`, with `sensor_id` and the threshold you measured. A sensor without a class can still be chosen: **Rooms and devices** → the room → add a detector, a motion sensor or a door, under *Sensors without a type*.

## Troubleshooting
- *No sidebar entry after the wizard* — reload the page (Ctrl+F5).
- *Grey lights* — the device is offline or the entity was removed: *Configure → Rooms*.
- *Costs at zero* — tap the *Tariff* bar in the Energy view and enter your price per kWh.
- *Time-of-use rate* — tap the *Tariff* bar → *I have a time-of-use or variable rate*. The choice is saved in Home Assistant and applies to every device, so it needs an administrator.
- *My sensor only says F1, F2 or F3* — choose *Three bands* and enter the prices: Aurora Glass works out the band by itself. *From a sensor* is for sensors that give a price (€/kWh, ct/kWh, €/MWh).

## Remove
Settings → Devices & services → Aurora Glass → Delete, then uninstall it from the Marketplace (or HACS).

## For developers
The card sources are in `src/` (open `src/index.html` for the preview, `src/tests/harness.html` for a simulated Home Assistant). `python tools/build.py` builds the integration's frontend, `dist/` and the download zip.

## Support Aurora Glass
Aurora Glass is free and will stay free. I build it in my spare time and test every release on my own Home Assistant. If it is useful to you:

- ⭐ **Star this repository**: it is free and helps other people find it.
- ☕ **[Buy me a coffee on Ko-fi](https://ko-fi.com/domotikpro)**: one-time or monthly, by card or PayPal.

Contributions are voluntary: Aurora Glass is the same for everyone.

## License
[GPL-3.0](LICENSE). You can use, study, modify and share it, commercially too, as long as every modified version you distribute stays under GPL-3.0, comes with its source code and keeps the original notice: © 2026 DomotikPro.it (Luca Pinelli).

The name "Aurora Glass" and the DomotikPro.it brand are not covered by the license: a modified version must use a different name.

---
Made by [DomotikPro.it](https://domotikpro.it/?utm_source=github&utm_medium=readme&utm_campaign=aurora-glass&utm_content=footer) — practical guides for a reliable smart home.

"""Dal salvataggio vero alla pagina: integrazione avviata, salvataggi dal websocket, configurazione letta dalla pagina registrata.

Nella 3.8.1 il banco di prova costruiva la scheda per conto suo e non vedeva che editor.py scartava le chiavi nuove.
Qui la configurazione è quella che Home Assistant consegna davvero al browser, e l'elenco delle chiavi da provare viene
letto dal codice della finestra «Stanze e dispositivi»: una chiave nuova dimenticata in Python fa fallire il test.
"""

from __future__ import annotations

import json
from pathlib import Path
import re
from unittest.mock import patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.components import frontend
from homeassistant.core import HomeAssistant

from custom_components.aurora_glass.const import DOMAIN
from custom_components.aurora_glass.editor import DEVICES_SCHEMA, ROOM_SCHEMA
from custom_components.aurora_glass.helpers import build_card_config

FINESTRA = (Path(__file__).parents[1] / "src" / "js" / "stanze-dispositivi.js").read_text(encoding="utf-8")
ELENCHI_STANZA = json.loads(re.search(r"var ROOM_LISTS = (\[[^\]]+\]);", FINESTRA).group(1))
DISPOSITIVI = re.search(r"\n        devices: \{\n(.*?)\n        \},\n", FINESTRA, re.S).group(1)
CHIAVI = dict(re.findall(r"(\w+): (list\(|d\.)", DISPOSITIVI))


def test_chiavi_lette_dalla_finestra() -> None:
    """Se la finestra cambia forma, meglio saperlo che provare un elenco vuoto."""
    assert {"lights", "smoke", "covers"} <= set(ELENCHI_STANZA)
    assert {"energy", "garden_z4_sw", "garden_z4_moist_more", "vacuums", "ups_voltage"} <= set(CHIAVI) and len(CHIAVI) > 40


@pytest.mark.parametrize("key", ELENCHI_STANZA)
def test_ogni_elenco_della_stanza_arriva_alla_scheda(key: str) -> None:
    room = ROOM_SCHEMA({"name": "Prova", key: ["sensor.prova"]})
    assert build_card_config({"rooms": [room], "devices": {}, "scenes": {}})["rooms"][0][key] == ["sensor.prova"]


@pytest.mark.parametrize("key", sorted(CHIAVI))
def test_ogni_dispositivo_arriva_alla_scheda(key: str) -> None:
    value = "Prova" if key in ("currency", "vacuum_model") else "sensor.prova"
    if key == "currency":
        value = "Fr."
    sent = {key: [value] if CHIAVI[key] == "list(" else value}
    if key.endswith("_moist_more"):
        sent[key.removesuffix("_more")] = "sensor.primo"
    if key == "vacuum_model":
        sent["vacuums"] = ["vacuum.robot"]
    devices = DEVICES_SCHEMA(sent)
    assert devices[key] == sent[key], "scartata da editor.py"
    assert value in json.dumps(build_card_config({"rooms": [], "devices": devices, "scenes": {}})), "dimenticata in helpers.build_card_config"


async def test_dal_salvataggio_alla_pagina(hass: HomeAssistant, hass_ws_client) -> None:
    entry = MockConfigEntry(domain=DOMAIN, title="Aurora", data={"name": "Aurora", "icon": "mdi:home-heart", "language": "it", "url_path": "aurora"},
                            options={"rooms": [{"area_id": None, "name": "Cucina", "image": "cucina", "lights": ["light.cucina"]}],
                                     "devices": {"energy": "sensor.energia", "currency": "€", "garden_z1_moist": "sensor.umidita_1"}, "scenes": {}})
    entry.add_to_hass(hass)
    client = await hass_ws_client(hass)
    # le pagine del frontend non servono (qui non è installato): basta il registro delle pagine, che è quello che legge il browser
    hass.config.components.update({"frontend", "panel_custom"})
    with patch("homeassistant.components.frontend.add_extra_js_url"):
        assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    def card() -> dict:
        return hass.data[frontend.DATA_PANELS]["aurora"].config["card"]

    prima = card()
    assert prima["garden"]["zones"] == [{"switch": None, "moisture": "sensor.umidita_1"}] and "tariff" not in prima["entities"]["energy"]

    async def ws(n: int, kind: str, **data) -> None:
        await client.send_json({"id": n, "type": kind, "entry_id": entry.entry_id, **data})
        msg = await client.receive_json()
        assert msg["success"], msg
        await hass.async_block_till_done()

    await ws(1, "aurora_glass/tariff/save", tariff={"f1": 0.29, "f2": 0.27, "f3": 0.24})
    await ws(2, "aurora_glass/config/save", scenes={},
             rooms=[{"name": "Cucina", "lights": ["light.cucina"], "smoke": ["binary_sensor.fumo_esp32"], "motion": ["binary_sensor.radar_esp32"]}],
             devices={"energy": "sensor.energia", "garden_z1_moist": "sensor.umidita_1", "garden_z1_moist_more": ["sensor.umidita_2"]})
    dopo = card()
    assert dopo["rooms"][0]["smoke"] == ["binary_sensor.fumo_esp32"] and dopo["rooms"][0]["motion"] == ["binary_sensor.radar_esp32"]
    assert dopo["garden"]["zones"] == [{"switch": None, "moisture": "sensor.umidita_1", "moistures": ["sensor.umidita_1", "sensor.umidita_2"]}]
    assert dopo["entities"]["energy"] == {"energyTotal": "sensor.energia", "tariff": {"f1": 0.29, "f2": 0.27, "f3": 0.24}}
    json.dumps(dopo)   # quello che parte verso il browser

    # tolto tutto si torna alla pagina di prima
    await ws(3, "aurora_glass/tariff/save", tariff=None)
    await ws(4, "aurora_glass/config/save", scenes={}, rooms=[{"name": "Cucina", "image": "cucina", "lights": ["light.cucina"]}],
             devices={"energy": "sensor.energia", "garden_z1_moist": "sensor.umidita_1", "garden_z1_moist_more": []})
    assert card() == prima

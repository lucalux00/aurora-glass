"""Rilevatori di fumo, gas e monossido (3.10.0): trovati nell'area, proposti, salvati fino alla scheda. Anche quelli ESP32."""

from __future__ import annotations

from unittest.mock import patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import area_registry as ar, entity_registry as er
from homeassistant.setup import async_setup_component

from custom_components.aurora_glass.const import DOMAIN
from custom_components.aurora_glass.editor import async_setup_editor
from custom_components.aurora_glass.helpers import build_card_config, detect_room, suggested_areas

FUMO, GAS, MONOSSIDO = "binary_sensor.fumo_cucina", "binary_sensor.gas_cucina", "binary_sensor.monossido_caldaia"
RADAR, SENZA_CLASSE = "binary_sensor.radar_esp32", "binary_sensor.gpio4_esp32"
SENSORI = {"fumo_cucina": "smoke", "gas_cucina": "gas", "monossido_caldaia": "carbon_monoxide",
           "radar_esp32": "presence", "gpio4_esp32": None, "guasto_forno": "problem"}


async def _in_area(hass: HomeAssistant, nomi: list[str]) -> str:
    """Sensori binari template, con la classe che dà anche ESPHome, assegnati all'area Cucina."""
    area = ar.async_get(hass).async_create("Cucina")
    assert await async_setup_component(hass, "template", {"template": [{"binary_sensor": [
        {"name": n, "unique_id": n, "state": "{{ false }}", **({"device_class": SENSORI[n]} if SENSORI[n] else {})} for n in nomi
    ]}]})
    await hass.async_block_till_done()
    for n in nomi:
        er.async_get(hass).async_update_entity(f"binary_sensor.{n}", area_id=area.id)
    return area.id


def _senza_pagina(hass: HomeAssistant):
    """Si prova la procedura guidata, non il frontend."""
    hass.config.components.update({"frontend", "http", "panel_custom", "websocket_api"})
    return (patch("custom_components.aurora_glass.async_setup", return_value=True),
            patch("custom_components.aurora_glass.async_setup_entry", return_value=True))


async def test_rilevatori_trovati_nell_area(hass: HomeAssistant) -> None:
    area_id = await _in_area(hass, list(SENSORI))
    room = detect_room(hass, area_id)
    assert room["smoke"] == [FUMO, GAS, MONOSSIDO]
    assert room["motion"] == [RADAR], "la presenza di un radar ESP32 è un sensore di movimento"
    assert SENZA_CLASSE not in sum(room.values(), []), "senza classe non si indovina: lo sceglie l'utente"


async def test_area_con_il_solo_rilevatore_e_una_stanza(hass: HomeAssistant) -> None:
    assert await _in_area(hass, ["fumo_cucina"]) in suggested_areas(hass)


async def test_procedura_guidata_propone_e_salva(hass: HomeAssistant) -> None:
    area_id = await _in_area(hass, ["fumo_cucina", "gas_cucina"])
    setup, setup_entry = _senza_pagina(hass)
    with setup, setup_entry:
        r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": config_entries.SOURCE_USER})
        r = await hass.config_entries.flow.async_configure(r["flow_id"], {"name": "Aurora", "icon": "mdi:home-heart", "language": "it"})
        r = await hass.config_entries.flow.async_configure(r["flow_id"], {"areas": [area_id], "extra_rooms": 0})
        field = next(k for k in r["data_schema"].schema if str(k) == "smoke")
        assert field.description == {"suggested_value": [FUMO, GAS]}
        r = await hass.config_entries.flow.async_configure(r["flow_id"], {"name": "Cucina", "image": "cucina", "smoke": [FUMO, GAS]})
        while r["type"] == FlowResultType.FORM:
            r = await hass.config_entries.flow.async_configure(r["flow_id"], {"currency": "€"} if r["step_id"] == "devices" else {})
        entry = r["result"]
    assert build_card_config({**entry.data, **entry.options}, entry.entry_id)["rooms"][0]["smoke"] == [FUMO, GAS]


@pytest.mark.parametrize(("salvati", "proposti"), [(None, [FUMO]), ([], None), ([SENZA_CLASSE], [SENZA_CLASSE])])
async def test_configura_su_una_plancia_gia_fatta(hass: HomeAssistant, salvati, proposti) -> None:
    """Stanza salvata prima della 3.10.0: il rilevatore si propone. Tolto dall'utente o scelto a mano (ESP32 senza classe): si rispetta."""
    area_id = await _in_area(hass, ["fumo_cucina", "gpio4_esp32"])
    room = {"area_id": area_id, "name": "Cucina", "image": "cucina", "lights": [], "motion": [], "openings": [], "temperature": [], "covers": []}
    if salvati is not None:
        room["smoke"] = salvati
    entry = MockConfigEntry(domain=DOMAIN, data={"name": "Aurora", "url_path": "aurora"}, options={"rooms": [room], "devices": {"currency": "€"}, "scenes": {}})
    entry.add_to_hass(hass)
    setup, setup_entry = _senza_pagina(hass)
    with setup, setup_entry:
        r = await hass.config_entries.options.async_init(entry.entry_id)
        r = await hass.config_entries.options.async_configure(r["flow_id"], {"next_step_id": "areas"})
        r = await hass.config_entries.options.async_configure(r["flow_id"], {"areas": [area_id], "extra_rooms": 0})
        field = next(k for k in r["data_schema"].schema if str(k) == "smoke")
        assert field.description == ({"suggested_value": proposti} if proposti else {})
        r = await hass.config_entries.options.async_configure(r["flow_id"], {"name": "Cucina", "image": "cucina", **({"smoke": proposti} if proposti else {})})
        while r["type"] == FlowResultType.FORM:
            r = await hass.config_entries.options.async_configure(r["flow_id"], {})
    assert build_card_config(entry.options, entry.entry_id)["rooms"][0]["smoke"] == (proposti or [])


async def test_editor_salva_i_rilevatori(hass: HomeAssistant, hass_ws_client) -> None:
    entry = MockConfigEntry(domain=DOMAIN, data={"url_path": "aurora"}, options={"rooms": [{"name": "Cucina"}], "devices": {}, "scenes": {}})
    entry.add_to_hass(hass)
    async_setup_editor(hass)
    client = await hass_ws_client(hass)
    save = {"type": "aurora_glass/config/save", "entry_id": entry.entry_id, "devices": {}, "scenes": {}}
    await client.send_json({"id": 1, **save, "rooms": [{"name": "Cucina", "smoke": [FUMO, SENZA_CLASSE]}, {"name": "Studio"}]})
    assert (await client.receive_json())["success"]
    rooms = build_card_config(entry.options, entry.entry_id)["rooms"]
    assert [r["smoke"] for r in rooms] == [[FUMO, SENZA_CLASSE], []]
    await client.send_json({"id": 2, **save, "rooms": [{"name": "Cucina", "smoke": ["non è un entity_id"]}]})
    assert not (await client.receive_json())["success"]
    assert entry.options["rooms"][0]["smoke"] == [FUMO, SENZA_CLASSE]

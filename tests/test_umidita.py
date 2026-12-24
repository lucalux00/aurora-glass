"""Più sensori di umidità del terreno nella stessa zona del giardino (3.10.0). Con un sensore solo non cambia niente."""

from __future__ import annotations

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant

from custom_components.aurora_glass.const import DOMAIN
from custom_components.aurora_glass.editor import async_setup_editor
from custom_components.aurora_glass.helpers import build_card_config

A, B, C = "sensor.umidita_a", "sensor.umidita_b", "sensor.umidita_c"
VALVOLA = "switch.valvola_prato"


def _zone(devices: dict) -> list[dict]:
    return build_card_config({"rooms": [], "devices": devices, "scenes": {}}).get("garden", {}).get("zones", [])


@pytest.mark.parametrize(("devices", "zone"), [
    ({"garden_z1_sw": VALVOLA, "garden_z1_moist": A}, {"switch": VALVOLA, "moisture": A}),
    ({"garden_z1_sw": VALVOLA}, {"switch": VALVOLA, "moisture": None}),
    ({"garden_z1_sw": VALVOLA, "garden_z1_moist": ""}, {"switch": VALVOLA, "moisture": ""}),
    ({"garden_z1_moist": A}, {"switch": None, "moisture": A}),
])
def test_configurazioni_gia_salvate_identiche(devices, zone) -> None:
    """Le stesse zone, parola per parola, che costruiva la 3.9.3."""
    assert _zone(devices) == [zone]


@pytest.mark.parametrize(("devices", "moisture", "moistures"), [
    ({"garden_z2_moist": A, "garden_z2_moist_more": [B, C]}, A, [A, B, C]),
    ({"garden_z2_moist": A, "garden_z2_moist_more": [A, B, B]}, A, [A, B]),   # lo stesso sensore scelto due volte
    ({"garden_z2_moist": None, "garden_z2_moist_more": [B]}, B, None),       # tolto il primo: resta una zona con un sensore solo
    ({"garden_z2_moist": A, "garden_z2_moist_more": []}, A, None),
])
def test_piu_sensori_nella_zona(devices, moisture, moistures) -> None:
    zone = _zone(devices)
    assert len(zone) == 1 and zone[0]["moisture"] == moisture
    assert zone[0].get("moistures") == moistures and ("moistures" in zone[0]) == bool(moistures)


async def test_salvataggio_e_rilettura(hass: HomeAssistant, hass_ws_client) -> None:
    entry = MockConfigEntry(domain=DOMAIN, data={"url_path": "aurora"}, options={"rooms": [{"name": "Prato"}], "devices": {}, "scenes": {}})
    entry.add_to_hass(hass)
    async_setup_editor(hass)
    client = await hass_ws_client(hass)
    save = {"type": "aurora_glass/config/save", "entry_id": entry.entry_id, "rooms": [{"name": "Prato"}], "scenes": {}}
    await client.send_json({"id": 1, **save, "devices": {
        "garden_z1_sw": VALVOLA, "garden_z1_moist": A, "garden_z1_moist_more": [B, C], "garden_z2_moist": B, "garden_z2_moist_more": []}})
    assert (await client.receive_json())["success"]
    assert "garden_z2_moist_more" not in entry.options["devices"], "gli elenchi vuoti non si salvano"
    zones = build_card_config(entry.options, entry.entry_id)["garden"]["zones"]
    assert zones == [{"switch": VALVOLA, "moisture": A, "moistures": [A, B, C]}, {"switch": None, "moisture": B}]
    await client.send_json({"id": 2, "type": "aurora_glass/config", "entry_id": entry.entry_id})
    assert (await client.receive_json())["result"]["devices"]["garden_z1_moist_more"] == [B, C]
    # un'entità scritta male non passa e non cambia niente
    await client.send_json({"id": 3, **save, "devices": {"garden_z1_moist": A, "garden_z1_moist_more": ["umidità del prato"]}})
    assert not (await client.receive_json())["success"]
    assert entry.options["devices"]["garden_z1_moist_more"] == [B, C]

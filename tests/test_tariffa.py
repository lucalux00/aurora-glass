"""Tariffa a fasce F1/F2/F3 o prezzo da un sensore (3.10.0). Chi ha la tariffa unica non trova nessuna chiave nuova."""

from __future__ import annotations

from unittest.mock import patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant

from custom_components.aurora_glass.const import DOMAIN
from custom_components.aurora_glass.editor import async_setup_editor
from custom_components.aurora_glass.helpers import build_card_config

DISPOSITIVI = {"power": "sensor.potenza", "energy": "sensor.energia", "currency": "€", "garden_z1_moist": "sensor.umidita", "vacuums": ["vacuum.robot"]}
DUE, TRE, SENSORE = {"f1": 0.29, "f23": 0.25}, {"f1": 0.29, "f2": 0.27, "f3": 0.24}, {"entity": "sensor.prezzo_energia"}


@pytest.fixture
def entry(hass: HomeAssistant) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, data={"name": "Aurora", "url_path": "aurora"},
                            options={"rooms": [{"name": "Salotto", "lights": ["light.salotto"]}], "devices": dict(DISPOSITIVI), "scenes": {"morning": ["light.salotto"]}})
    entry.add_to_hass(hass)
    async_setup_editor(hass)
    return entry


def _energia(entry: MockConfigEntry) -> dict:
    return build_card_config({**entry.data, **entry.options}, entry.entry_id)["entities"]["energy"]


async def _salva(client, entry: MockConfigEntry, tariff, n: int = 1) -> dict:
    await client.send_json({"id": n, "type": "aurora_glass/tariff/save", "entry_id": entry.entry_id, "tariff": tariff})
    return await client.receive_json()


async def test_salva_cambia_e_toglie(hass: HomeAssistant, hass_ws_client, entry) -> None:
    client = await hass_ws_client(hass)
    prima = {k: dict(v) if isinstance(v, dict) else list(v) for k, v in entry.options.items()}
    unica = _energia(entry)
    assert "tariff" not in unica
    for n, tariff in enumerate((DUE, TRE, SENSORE), start=1):
        assert (await _salva(client, entry, tariff, n))["success"]
        assert _energia(entry) == {**unica, "tariff": tariff}
        assert {**entry.options, "devices": {k: v for k, v in entry.options["devices"].items() if k != "tariff"}} == prima, "cambia solo la tariffa"
    assert (await _salva(client, entry, None, 9))["success"]
    assert dict(entry.options) == prima and _energia(entry) == unica, "tornati alla tariffa unica resta la configurazione di prima"


@pytest.mark.parametrize("tariff", [
    {}, {"f1": 0.29}, {"f1": 0.29, "f2": 0.27}, {**TRE, "f23": 0.25}, {"f1": 0, "f23": 0.25}, {"f1": 29, "f23": 25}, {"f1": "poco", "f23": 0.25},
    {"entity": "prezzo dell'energia"}, {"entity": ""}, {**DUE, "entity": "sensor.prezzo_energia"}, "f1", [0.29, 0.25],
])
async def test_tariffe_sbagliate_rifiutate(hass: HomeAssistant, hass_ws_client, entry, tariff) -> None:
    client = await hass_ws_client(hass)
    assert (await _salva(client, entry, DUE))["success"]
    assert not (await _salva(client, entry, tariff, 2))["success"]
    assert _energia(entry)["tariff"] == DUE


async def test_solo_amministratori(hass: HomeAssistant, hass_ws_client, hass_read_only_access_token, entry) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    msg = await _salva(client, entry, DUE)
    assert not msg["success"] and msg["error"]["code"] == "unauthorized"
    assert "tariff" not in entry.options["devices"]


async def test_plancia_che_non_esiste(hass: HomeAssistant, hass_ws_client, entry) -> None:
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "aurora_glass/tariff/save", "entry_id": "un_altra", "tariff": DUE})
    assert (await client.receive_json())["error"]["code"] == "not_found"


@pytest.mark.parametrize("mandata", [{}, {"tariff": {"f1": 9, "f23": 9}}, {"tariff": None}])
async def test_salvare_le_stanze_non_tocca_la_tariffa(hass: HomeAssistant, hass_ws_client, entry, mandata) -> None:
    """La finestra «Stanze e dispositivi» riscrive tutti i dispositivi: la tariffa resta quella salvata."""
    client = await hass_ws_client(hass)
    assert (await _salva(client, entry, TRE))["success"]
    await client.send_json({"id": 2, "type": "aurora_glass/config/save", "entry_id": entry.entry_id, "rooms": [{"name": "Salotto"}], "scenes": {},
                            "devices": {"energy": "sensor.energia_nuova", **mandata}})
    assert (await client.receive_json())["success"]
    assert _energia(entry) == {"energyTotal": "sensor.energia_nuova", "tariff": TRE}


async def test_configura_dispositivi_non_tocca_tariffa_e_umidita(hass: HomeAssistant, entry) -> None:
    """Impostazioni → Aurora Glass → Configura → Dispositivi: le scelte fatte dalla plancia restano."""
    hass.config_entries.async_update_entry(entry, options={**entry.options, "devices": {**DISPOSITIVI, "tariff": DUE, "garden_z1_moist_more": ["sensor.umidita_2"]}})
    hass.config.components.update({"frontend", "http", "panel_custom", "websocket_api"})
    with patch("custom_components.aurora_glass.async_setup", return_value=True), patch("custom_components.aurora_glass.async_setup_entry", return_value=True):
        r = await hass.config_entries.options.async_init(entry.entry_id)
        r = await hass.config_entries.options.async_configure(r["flow_id"], {"next_step_id": "devices"})
        await hass.config_entries.options.async_configure(r["flow_id"], {"energy": "sensor.energia", "currency": "€"})
    card = build_card_config({**entry.data, **entry.options}, entry.entry_id)
    assert card["entities"]["energy"] == {"energyTotal": "sensor.energia", "tariff": DUE}
    assert card["garden"]["zones"][0]["moistures"] == ["sensor.umidita", "sensor.umidita_2"]


def test_senza_contatore_niente_tariffa() -> None:
    """Tolti tutti i sensori di energia non resta una sezione Energia fatta della sola tariffa."""
    assert "energy" not in build_card_config({"rooms": [], "devices": {"tariff": DUE}, "scenes": {}})["entities"]

"""Procedura guidata di Aurora Glass: nome e lingua, stanze, dispositivi, scene.

Le stesse schermate servono alla prima configurazione (ConfigFlow) e per cambiare
tutto in seguito da Impostazioni → Dispositivi e servizi → Aurora Glass → Configura (OptionsFlow).
"""

from __future__ import annotations

import copy
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.const import CONF_ICON, CONF_NAME
from homeassistant.core import callback
from homeassistant.helpers import instance_id, selector

from .const import (
    CONF_DEVICES,
    CONF_LANGUAGE,
    CONF_ROOMS,
    CONF_SCENES,
    CONF_URL_PATH,
    DEFAULT_ICON,
    DEFAULT_NAME,
    DOMAIN,
    LANGUAGES,
    LIGHT_IMAGES,
)
from .helpers import (
    MOTION_CLASSES,
    OPEN_CLASSES,
    SMOKE_CLASSES,
    area_name,
    as_list,
    currency_symbol,
    detect_appliances,
    detect_devices,
    detect_room,
    entity_label,
    guess_image,
    lamp_candidates,
    match_room,
    suggested_areas,
    unique_url_path,
)
from homeassistant.helpers import entity_registry as er

from .packs import PACKS_PAGE, PackError, lang_of, version_tuple

MAX_EXTRA_ROOMS = 20


def _ent(multiple: bool = False, **cfg) -> selector.EntitySelector:
    return selector.EntitySelector(selector.EntitySelectorConfig(multiple=multiple, **cfg))


def _sv(value: Any) -> dict[str, Any]:
    """Valore proposto ma cancellabile (vol.Optional con suggested_value)."""
    return {"suggested_value": value} if value not in (None, [], "") else {}


class AuroraFlowSteps:
    """Passi comuni alla prima configurazione e alle opzioni. self._conf contiene tutto."""

    _conf: dict[str, Any]
    _queue: list[dict[str, Any]]
    _rooms_out: list[dict[str, Any]]
    _only: str | None = None   # nelle opzioni: rifà solo una parte e poi salva

    # ---------------------------------------------------------------- generale
    def _general_schema(self) -> vol.Schema:
        c = self._conf
        return vol.Schema({
            vol.Required(CONF_NAME, default=c.get(CONF_NAME, DEFAULT_NAME)): selector.TextSelector(),
            vol.Required(CONF_ICON, default=c.get(CONF_ICON, DEFAULT_ICON)): selector.IconSelector(),
            vol.Required(CONF_LANGUAGE, default=c.get(CONF_LANGUAGE, "auto")): selector.SelectSelector(
                selector.SelectSelectorConfig(options=LANGUAGES, translation_key="language", mode=selector.SelectSelectorMode.LIST)
            ),
        })

    # ---------------------------------------------------------------- stanze: scelta delle aree
    async def async_step_areas(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        hass = self.hass
        current = self._conf.get(CONF_ROOMS)
        if user_input is not None:
            areas = user_input.get("areas") or []
            extra = int(user_input.get("extra_rooms") or 0)
            if not areas and not extra:
                return self.async_show_form(step_id="areas", data_schema=self._areas_schema(areas, extra), errors={"base": "no_rooms"}, last_step=False)
            old = {r.get("area_id"): r for r in (current or []) if r.get("area_id")}
            old_free = [r for r in (current or []) if not r.get("area_id")]
            self._queue = []
            for area_id in areas:
                if area_id in old:
                    room = dict(old[area_id])
                    # stanze salvate prima della 3.9.0 (tapparelle) o della 3.10.0 (fumo e gas): si propone quello che c'è nell'area
                    missing = [k for k in ("covers", "smoke") if k not in room]
                    if missing:
                        found = detect_room(hass, area_id)
                        room.update({k: found[k] for k in missing})
                    self._queue.append(room)
                    continue
                name = area_name(hass, area_id)
                room = {"area_id": area_id, "name": name, "image": guess_image(name)}
                room.update(detect_room(hass, area_id))
                self._queue.append(room)
            for i in range(extra):
                self._queue.append(dict(old_free[i]) if i < len(old_free) else {"name": "", "lights": []})
            self._rooms_out = []
            return await self.async_step_room()

        if current is not None:
            areas = [r["area_id"] for r in current if r.get("area_id")]
            extra = len([r for r in current if not r.get("area_id")])
        else:
            areas = suggested_areas(hass)
            extra = 0 if areas else 2
        return self.async_show_form(step_id="areas", data_schema=self._areas_schema(areas, extra), last_step=False,
                                    description_placeholders={"found": str(len(areas))})

    def _areas_schema(self, areas: list[str], extra: int) -> vol.Schema:
        return vol.Schema({
            vol.Optional("areas", default=areas): selector.AreaSelector(selector.AreaSelectorConfig(multiple=True)),
            vol.Required("extra_rooms", default=extra): selector.NumberSelector(
                selector.NumberSelectorConfig(min=0, max=MAX_EXTRA_ROOMS, step=1, mode=selector.NumberSelectorMode.BOX)
            ),
        })

    # ---------------------------------------------------------------- stanze: una alla volta
    async def async_step_room(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        index = len(self._rooms_out)
        room = self._queue[index]
        errors: dict[str, str] = {}
        if user_input is not None:
            name = (user_input.get("name") or "").strip()
            if not name:
                errors["name"] = "name_required"
            else:
                done = {
                    "area_id": room.get("area_id"),
                    "name": name,
                    "image": user_input.get("image") or guess_image(name),
                    "lights": user_input.get("lights") or [],
                    "motion": user_input.get("motion") or [],
                    "openings": user_input.get("openings") or [],
                    "smoke": user_input.get("smoke") or [],
                    "temperature": user_input.get("temperature") or [],
                    "covers": user_input.get("covers") or [],
                }
                self._rooms_out.append(done)
                if len(self._rooms_out) < len(self._queue):
                    return await self.async_step_room()
                return await self.async_step_lights()
            room = dict(room, **{k: v for k, v in user_input.items()})

        schema = vol.Schema({
            vol.Required("name", default=room.get("name") or ""): selector.TextSelector(),
            vol.Optional("lights", description=_sv(room.get("lights"))): _ent(True, include_entities=self._lamp_list(room.get("lights"))),
            vol.Optional("motion", description=_sv(room.get("motion"))): _ent(True, filter=[{"domain": "binary_sensor", "device_class": list(MOTION_CLASSES)}]),
            vol.Optional("openings", description=_sv(room.get("openings"))): _ent(True, filter=[{"domain": "binary_sensor", "device_class": list(OPEN_CLASSES)}, {"domain": "lock"}]),
            vol.Optional("smoke", description=_sv(room.get("smoke"))): _ent(True, filter=[{"domain": "binary_sensor", "device_class": list(SMOKE_CLASSES)}]),
            vol.Optional("temperature", description=_sv(room.get("temperature"))): _ent(True, filter=[{"domain": "sensor", "device_class": "temperature"}]),
            vol.Optional("covers", description=_sv(room.get("covers"))): _ent(True, domain="cover"),
            vol.Required("image", default=room.get("image") or guess_image(room.get("name", ""))): selector.SelectSelector(
                selector.SelectSelectorConfig(options=LIGHT_IMAGES, translation_key="image", mode=selector.SelectSelectorMode.DROPDOWN)
            ),
        })
        area = area_name(self.hass, room["area_id"]) if room.get("area_id") else "—"
        return self.async_show_form(step_id="room", data_schema=schema, errors=errors, last_step=False,
                                    description_placeholders={"current": str(index + 1), "total": str(len(self._queue)), "area": area})

    def _lamp_list(self, chosen: list[str] | None = None) -> list[str]:
        """Le lampade proponibili (luci vere e relè), più quelle già scelte: niente sirene o interruttori delle telecamere."""
        if not hasattr(self, "_lamps") or self._lamps is None:
            self._lamps = lamp_candidates(self.hass)
        return sorted(set(self._lamps) | set(chosen or []))

    # ---------------------------------------------------------------- luci che non sono in nessuna area
    async def async_step_lights(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Una sola schermata per mettere nelle stanze tutte le luci e i relè senza area, con proposte dal nome."""
        rooms = self._rooms_out
        self._lamp_list()
        used = {e for r in rooms for e in r["lights"]}
        loose = sorted(e for e, area in self._lamps.items() if area is None and e not in used)
        keys = self._room_keys(rooms)
        if user_input is not None or not loose:
            if user_input:
                ent_reg = er.async_get(self.hass)
                assign = bool(user_input.get("assign_areas"))
                for key, room in zip(keys, rooms):
                    for entity_id in user_input.get(key) or []:
                        if entity_id not in room["lights"]:
                            room["lights"].append(entity_id)
                            if assign and room.get("area_id") and ent_reg.async_get(entity_id):
                                ent_reg.async_update_entity(entity_id, area_id=room["area_id"])
            self._conf[CONF_ROOMS] = rooms
            if self._only == "rooms":
                return self._finish()
            return await self.async_step_devices()
        guess: dict[int, list[str]] = {}
        for entity_id in loose:
            i = match_room(entity_label(self.hass, entity_id) + " " + entity_id, rooms)
            if i is not None:
                guess.setdefault(i, []).append(entity_id)
        fields: dict[Any, Any] = {}
        for i, key in enumerate(keys):
            fields[vol.Optional(key, description=_sv(guess.get(i)))] = _ent(True, include_entities=loose)
        fields[vol.Required("assign_areas", default=False)] = selector.BooleanSelector()
        return self.async_show_form(step_id="lights", data_schema=vol.Schema(fields), last_step=self._only == "rooms",
                                    description_placeholders={"count": str(len(loose)), "guessed": str(sum(len(v) for v in guess.values()))})

    @staticmethod
    def _room_keys(rooms: list[dict[str, Any]]) -> list[str]:
        """Un campo per stanza, con il nome della stanza come etichetta (resi unici se due stanze si chiamano uguale)."""
        keys: list[str] = []
        for room in rooms:
            key, n = room["name"], 2
            while key in keys or key == "assign_areas":
                key, n = f"{room['name']} ({n})", n + 1
            keys.append(key)
        return keys

    # ---------------------------------------------------------------- dispositivi della casa
    async def async_step_devices(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            keys = ("alarm", "weather", "climate", "power", "energy", "appliances", "cameras", "currency")
            # le scelte fatte dalla plancia (robot, giardino, server…) restano: qui si cambiano solo questi campi
            extra = {k: v for k, v in (self._conf.get(CONF_DEVICES) or {}).items() if k not in keys}
            self._conf[CONF_DEVICES] = {**extra, **{k: user_input.get(k) for k in keys}}
            for k in ("climate", "appliances", "cameras"):
                self._conf[CONF_DEVICES][k] = as_list(user_input.get(k))
            if not self._conf[CONF_DEVICES].get("currency"):
                self._conf[CONF_DEVICES]["currency"] = currency_symbol(self.hass)
            if self._only == "devices":
                return self._finish()
            return await self.async_step_scenes()
        d = self._conf.get(CONF_DEVICES) or detect_devices(self.hass)
        # configurazioni fatte prima della 3.5: niente elettrodomestici, si propongono quelli trovati
        appliances = d.get("appliances") if "appliances" in d else detect_appliances(self.hass, d.get("power"))
        schema = vol.Schema({
            vol.Optional("alarm", description=_sv(d.get("alarm"))): _ent(domain="alarm_control_panel"),
            vol.Optional("weather", description=_sv(d.get("weather"))): _ent(domain="weather"),
            vol.Optional("climate", description=_sv(as_list(d.get("climate")))): _ent(True, domain="climate"),
            vol.Optional("power", description=_sv(d.get("power"))): _ent(filter=[{"domain": "sensor", "device_class": "power"}]),
            vol.Optional("energy", description=_sv(d.get("energy"))): _ent(filter=[{"domain": "sensor", "device_class": "energy"}]),
            vol.Optional("appliances", description=_sv(appliances)): _ent(True, filter=[{"domain": "sensor", "device_class": "power"}]),
            vol.Optional("cameras", description=_sv(d.get("cameras"))): _ent(True, domain="camera"),
            vol.Required("currency", default=d.get("currency") or currency_symbol(self.hass)): selector.TextSelector(),
        })
        return self.async_show_form(step_id="devices", data_schema=schema, last_step=self._only == "devices")

    # ---------------------------------------------------------------- scene rapide
    async def async_step_scenes(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            self._conf[CONF_SCENES] = {
                "morning": user_input.get("morning") or [],
                "cinema": user_input.get("cinema") or [],
                "dinner": user_input.get("dinner") or [],
                "night_alarm": bool(user_input.get("night_alarm", True)),
                "away_alarm": bool(user_input.get("away_alarm", True)),
            }
            return self._finish()
        s = self._conf.get(CONF_SCENES) or self._guess_scenes()
        allowed = ["light", "switch", "scene", "script"]
        fields: dict[Any, Any] = {
            vol.Optional("morning", description=_sv(s.get("morning"))): _ent(True, domain=allowed),
            vol.Optional("cinema", description=_sv(s.get("cinema"))): _ent(True, domain=allowed),
            vol.Optional("dinner", description=_sv(s.get("dinner"))): _ent(True, domain=allowed),
        }
        if (self._conf.get(CONF_DEVICES) or {}).get("alarm"):
            fields[vol.Required("night_alarm", default=s.get("night_alarm", True))] = selector.BooleanSelector()
            fields[vol.Required("away_alarm", default=s.get("away_alarm", True))] = selector.BooleanSelector()
        return self.async_show_form(step_id="scenes", data_schema=vol.Schema(fields))

    def _guess_scenes(self) -> dict[str, Any]:
        """Proposte: buongiorno = cucina, bagno e corridoio; cena = cucina e salotto; cinema = salotto."""
        first: dict[str, list[str]] = {}
        for room in self._conf.get(CONF_ROOMS, []):
            if room.get("lights"):
                first.setdefault(room.get("image") or guess_image(room.get("name", "")), []).append(room["lights"][0])

        def pick(*images: str) -> list[str]:
            return [e for img in images for e in first.get(img, [])[:1]]

        return {"morning": pick("cucina", "bagno_piccolo", "bagno_doccia", "corridoio"), "cinema": pick("salotto"),
                "dinner": pick("cucina", "salotto"), "night_alarm": True, "away_alarm": True}

    def _finish(self) -> ConfigFlowResult:
        raise NotImplementedError


class AuroraGlassConfigFlow(AuroraFlowSteps, ConfigFlow, domain=DOMAIN):
    """Prima configurazione: crea la plancia e la voce nella barra laterale."""

    VERSION = 1

    def __init__(self) -> None:
        self._conf = {}
        self._queue = []
        self._rooms_out = []
        self._lamps = None

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            self._conf.update(user_input)
            return await self.async_step_areas()
        if not self._conf.get(CONF_LANGUAGE):
            self._conf[CONF_LANGUAGE] = "auto"
        return self.async_show_form(step_id="user", data_schema=self._general_schema(), last_step=False)

    async def async_step_zeroconf(self, discovery_info: Any) -> ConfigFlowResult:
        """Dopo l'installazione da HACS (o dal Marketplace) e il riavvio: Home Assistant trova sé stesso in rete e propone Aurora Glass.

        Si risponde solo all'annuncio di questa istanza (stesso uuid) e solo se non c'è ancora nessuna plancia.
        """
        props = getattr(discovery_info, "properties", None) or {}
        if props.get("uuid") != await instance_id.async_get(self.hass):
            return self.async_abort(reason="not_this_instance")
        if self._async_current_entries(include_ignore=True):
            return self.async_abort(reason="already_configured")
        await self.async_set_unique_id(f"{DOMAIN}_welcome")
        self._abort_if_unique_id_configured()
        self.context["title_placeholders"] = {"name": "Aurora Glass"}
        return await self.async_step_welcome()

    async def async_step_welcome(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return await self.async_step_user()
        return self.async_show_form(step_id="welcome", last_step=False)

    def _finish(self) -> ConfigFlowResult:
        c = self._conf
        data = {
            CONF_NAME: c[CONF_NAME].strip() or DEFAULT_NAME,
            CONF_ICON: c.get(CONF_ICON) or DEFAULT_ICON,
            CONF_LANGUAGE: c.get(CONF_LANGUAGE, "auto"),
            CONF_URL_PATH: unique_url_path(self.hass, c[CONF_NAME]),
        }
        options = {CONF_ROOMS: c.get(CONF_ROOMS, []), CONF_DEVICES: c.get(CONF_DEVICES, {}), CONF_SCENES: c.get(CONF_SCENES, {})}
        return self.async_create_entry(title=data[CONF_NAME], data=data, options=options)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return AuroraGlassOptionsFlow()


class AuroraGlassOptionsFlow(AuroraFlowSteps, OptionsFlow):
    """Configura: cambia nome e lingua, stanze, dispositivi o scene."""

    def __init__(self) -> None:
        self._conf = {}
        self._queue = []
        self._rooms_out = []
        self._lamps = None
        self._only = None
        self._catalog: list[dict[str, Any]] | None = None
        self._catalog_error = ""
        self._done: list[str] = []
        self._notice = ""

    def _load(self) -> None:
        if not self._conf:
            self._conf = copy.deepcopy({**self.config_entry.data, **self.config_entry.options})

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        self._load()
        return self.async_show_menu(step_id="init", menu_options=["general", "areas", "devices", "scenes", "packs", "license"])

    async def _ensure_catalog(self) -> dict[str, dict[str, Any]]:
        mgr = self.hass.data[DOMAIN]["packs"]
        if self._catalog is None:
            try:
                self._catalog = await mgr.async_catalog()
                self._catalog_error = ""
            except PackError as err:
                self._catalog, self._catalog_error = [], str(err)
        return {p["id"]: p for p in self._catalog}

    async def async_step_license(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Chiavi di licenza dei pacchetti a pagamento: aggiungi una chiave, o togline una (libera l'attivazione)."""
        mgr = self.hass.data[DOMAIN]["packs"]
        it = lang_of(self.hass) == "it"
        cat = await self._ensure_catalog()
        errors: dict[str, str] = {}
        detail = ""
        if user_input is not None:
            for key in user_input.get("remove", []):
                await mgr.async_remove_license(key)
            key = (user_input.get("key") or "").strip()
            if key:
                try:
                    lic = await mgr.async_add_license(key)
                except PackError as err:
                    errors["base"], detail = "pack_failed", str(err)
                else:
                    names = [self._pack_text(cat[p])[0] for p in cat if cat[p].get("licenza") and (lic["all"] or p in lic["packs"])]
                    what = ", ".join(names) or lic.get("name") or ("i pacchetti della chiave" if it else "the key's packs")
                    self._notice = (f"Chiave attivata: sblocca {what}. Spunta i pacchetti da installare." if it
                                    else f"Key activated: it unlocks {what}. Tick the packs to install.")
                    return await self.async_step_packs()
            if not errors:
                return self.async_create_entry(data=dict(self.config_entry.options))
        paid = [p for p in cat.values() if p.get("licenza")]
        lines = []
        for lic in mgr.licenses:
            covered = [self._pack_text(p)[0] for p in paid if lic.get("all") or p["id"] in lic.get("packs", [])]
            lines.append(f"- {lic.get('name') or ('Chiave' if it else 'Key')} {lic.get('display', '')}: {', '.join(covered) or '—'}")
        if self._catalog_error:
            status = self._catalog_error
        elif lines:
            status = ("Chiavi attive su questo Home Assistant:\n" if it else "Keys active on this Home Assistant:\n") + "\n".join(lines)
        else:
            status = "Nessuna chiave inserita." if it else "No key entered yet."
        options = [selector.SelectOptionDict(value=x["key"], label=f"{x.get('name') or ('Chiave' if it else 'Key')} {x.get('display', '')}") for x in mgr.licenses]
        fields: dict[Any, Any] = {vol.Optional("key", default=""): selector.TextSelector(selector.TextSelectorConfig(type=selector.TextSelectorType.TEXT))}
        if options:
            fields[vol.Optional("remove", default=[])] = selector.SelectSelector(
                selector.SelectSelectorConfig(options=options, multiple=True, mode=selector.SelectSelectorMode.LIST))
        return self.async_show_form(step_id="license", data_schema=vol.Schema(fields), errors=errors,
                                    description_placeholders={"status": status, "detail": detail, "packs_url": PACKS_PAGE})

    async def async_step_packs(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Pacchetti: spunta per scaricare e attivare, togli la spunta per rimuovere."""
        mgr = self.hass.data[DOMAIN]["packs"]
        it = lang_of(self.hass) == "it"
        cat = await self._ensure_catalog()
        errors: dict[str, str] = {}
        detail = ""
        notice, self._notice = self._notice, ""
        if user_input is not None:
            chosen = set(user_input.get("packs", []))
            self._done = []
            for pid in [p for p in mgr.installed if p not in chosen]:
                name = mgr.installed[pid].get("name", pid)
                await mgr.async_remove(pid)
                self._done.append(("Tolto: " if it else "Removed: ") + name)
            for pid in sorted(chosen):
                entry = cat.get(pid)
                have = mgr.installed.get(pid, {}).get("version")
                if not entry or (have and version_tuple(have) >= version_tuple(entry.get("versione"))):
                    continue
                try:
                    await mgr.async_install(entry)
                except PackError as err:
                    errors["base"], detail = "pack_failed", str(err)
                    break
                name, ver = self._pack_text(entry)[0], mgr.installed[pid]["version"]
                self._done.append((("Aggiornato: " if it else "Updated: ") if have else ("Installato: " if it else "Installed: ")) + f"{name} {ver}")
            if not errors:
                return await self.async_step_packs_done()
        options = []
        for pid, entry in cat.items():
            name, desc = self._pack_text(entry)
            have = mgr.installed.get(pid, {}).get("version")
            label = f"{name} {entry.get('versione', '')} — {desc}"
            if entry.get("licenza") and not have:
                if mgr.license_for(pid):
                    label += " (" + ("chiave attiva" if it else "key active") + ")"
                elif entry.get("gratis"):
                    label += " (" + ("regalo con la newsletter: serve la chiave che ti arriva per email" if it else "newsletter gift: needs the key from the email") + ")"
                else:
                    price = (not it and entry.get("prezzo_en")) or entry.get("prezzo") or ""
                    label += " (" + ("a pagamento" if it else "paid") + (f", {price}" if price else "") + (": serve la chiave" if it else ": needs a key") + ")"
            if have and version_tuple(have) < version_tuple(entry.get("versione")):
                label += f" ({'installato' if it else 'installed'} {have}, {'aggiornamento disponibile' if it else 'update available'})"
            options.append(selector.SelectOptionDict(value=pid, label=label))
        for pid, info in mgr.installed.items():
            if pid not in cat:
                options.append(selector.SelectOptionDict(value=pid, label=f"{info.get('name', pid)} {info.get('version', '')} ({'non più nel catalogo' if it else 'no longer in the catalog'})"))
        if self._catalog_error:
            status = self._catalog_error
        elif not options:
            status = "Nessun pacchetto disponibile per ora." if it else "No packs available yet."
        else:
            status = (f"{len(mgr.installed)} installati su {len(options)} disponibili." if it else f"{len(mgr.installed)} installed of {len(options)} available.")
        if notice:
            status = notice + "\n\n" + status
        schema = vol.Schema({
            vol.Optional("packs", default=sorted(mgr.installed)): selector.SelectSelector(
                selector.SelectSelectorConfig(options=options, multiple=True, mode=selector.SelectSelectorMode.LIST)
            )
        })
        return self.async_show_form(step_id="packs", data_schema=schema, errors=errors,
                                    description_placeholders={"status": status, "detail": detail, "packs_url": PACKS_PAGE})

    def _pack_text(self, entry: dict[str, Any]) -> tuple[str, str]:
        en = lang_of(self.hass) != "it"
        name = (en and entry.get("nome_en")) or entry.get("nome") or entry["id"]
        desc = (en and entry.get("descrizione_en")) or entry.get("descrizione") or ""
        return name, desc

    async def async_step_packs_done(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None or not self._done:
            return self.async_create_entry(data=dict(self.config_entry.options))
        return self.async_show_form(step_id="packs_done", data_schema=vol.Schema({}),
                                    description_placeholders={"summary": "\n".join("- " + d for d in self._done)})

    async def async_step_general(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        self._load()
        if user_input is not None:
            data = dict(self.config_entry.data)
            data.update({CONF_NAME: user_input[CONF_NAME].strip() or DEFAULT_NAME, CONF_ICON: user_input[CONF_ICON], CONF_LANGUAGE: user_input[CONF_LANGUAGE]})
            self.hass.config_entries.async_update_entry(self.config_entry, data=data, title=data[CONF_NAME])
            return self.async_create_entry(data=dict(self.config_entry.options))
        return self.async_show_form(step_id="general", data_schema=self._general_schema())

    async def async_step_areas(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        self._load()
        self._only = self._only or "rooms"
        return await super().async_step_areas(user_input)

    async def async_step_devices(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        self._load()
        self._only = self._only or "devices"
        return await super().async_step_devices(user_input)

    async def async_step_scenes(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        self._load()
        self._only = self._only or "scenes"
        return await super().async_step_scenes(user_input)

    def _finish(self) -> ConfigFlowResult:
        c = self._conf
        return self.async_create_entry(data={CONF_ROOMS: c.get(CONF_ROOMS, []), CONF_DEVICES: c.get(CONF_DEVICES, {}), CONF_SCENES: c.get(CONF_SCENES, {})})

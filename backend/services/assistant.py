"""Servicio del asistente guiado por botones.

NO es un chatbot libre. Solo responde a intents controlados y con
información VALIDADA de la estación:

1. Si existe un assistant_script para (station_id, intent), se devuelve.
2. Si no, se construye una respuesta a partir del contexto de la
   estación (audio/safety/touch/next). Nunca inventa rutas ni pide
   datos personales. No reemplaza al guía humano.
"""

from __future__ import annotations

from repositories.assistant import assistant_repository
from repositories.safety import safety_repository
from repositories.stations import stations_repository
from repositories.touch import touch_repository
from schemas.models import AssistantRequest, AssistantResponse
from services.exceptions import StationNotFoundError

_DERIVED = "station_context"


class AssistantService:
    def respond(self, req: AssistantRequest) -> AssistantResponse:
        station = stations_repository.get_by_id(req.station_id)
        if station is None:
            raise StationNotFoundError(f"No existe la estación '{req.station_id}'.")

        # 1) Respuesta validada precargada.
        script = assistant_repository.get_script(req.station_id, req.intent)
        if script is not None:
            return AssistantResponse(
                station_id=req.station_id,
                intent=req.intent,
                response_text=script["response_text"],
                source=script.get("source") or _DERIVED,
                can_speak=bool(script.get("can_speak", True)),
            )

        # 2) Fallback derivado del contexto de la estación.
        text = self._derive(req, station)
        return AssistantResponse(
            station_id=req.station_id,
            intent=req.intent,
            response_text=text,
            source=_DERIVED,
            can_speak=True,
        )

    def _derive(self, req: AssistantRequest, station: dict) -> str:
        intent = req.intent
        station_id = req.station_id

        if intent == "where_am_i":
            return (
                f"Estás en la estación {station['order']}: {station['name']}. "
                f"{station['short_description']}"
            )

        if intent == "short_version":
            return station["short_description"]

        if intent in ("touch_allowed", "touch_restricted"):
            touch = touch_repository.get_by_station(station_id)
            if touch is None:
                return "En esta estación no hay un recurso táctil disponible para tocar."
            if intent == "touch_allowed":
                if touch.get("touch_allowed", True):
                    return touch["instruction"]
                return "En esta estación el recurso no se puede tocar; explóralo con la audio guía."
            # touch_restricted
            return (
                touch.get("restriction")
                or "Puedes explorar el recurso con cuidado; no hay restricciones especiales."
            )

        if intent == "safety":
            points = safety_repository.list_by_station(station_id)
            if not points:
                return (
                    "No hay indicaciones de seguridad específicas aquí; "
                    "sigue al guía humano y la franja podotáctil."
                )
            return " ".join(f"{p['title']}: {p['description']}" for p in points)

        if intent == "next_station":
            next_id = station.get("next_station_id")
            if not next_id:
                return (
                    "Esta es la última estación del recorrido. "
                    "La salida está señalizada al frente."
                )
            nxt = stations_repository.get_by_id(next_id)
            if nxt:
                return (
                    f"La siguiente estación es la {nxt['order']}: {nxt['name']}. "
                    "Sigue la guía podotáctil de frente."
                )
            return "La siguiente estación está señalizada con la franja podotáctil."

        # need_help
        return (
            "Puedo darte información de esta estación. Para apoyo presencial, "
            "busca al guía humano. El asistente no reemplaza al guía."
        )


assistant_service = AssistantService()

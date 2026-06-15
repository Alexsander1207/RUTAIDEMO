"""Repositorio de scripts del asistente guiado (Supabase como fuente).

Devuelve la respuesta VALIDADA para un (station_id, intent) si existe.
El asistente no genera texto libre: si no hay script, el servicio
construye una respuesta a partir del contexto de la estación.
"""

from __future__ import annotations

from typing import Dict, Optional

from core.config import settings
from data import mock_data
from repositories.db import get_supabase_client

_TABLE = "assistant_scripts"
_FIELDS = "id, station_id, intent, response_text, source, can_speak"


class AssistantRepository:
    def get_script(self, station_id: str, intent: str) -> Optional[Dict]:
        if settings.use_database:
            res = (
                get_supabase_client()
                .table(_TABLE)
                .select(_FIELDS)
                .eq("station_id", station_id)
                .eq("intent", intent)
                .order("id")
                .limit(1)
                .execute()
            )
            return res.data[0] if res.data else None
        return next(
            (
                s
                for s in mock_data.ASSISTANT_SCRIPTS
                if s["station_id"] == station_id and s["intent"] == intent
            ),
            None,
        )


assistant_repository = AssistantRepository()

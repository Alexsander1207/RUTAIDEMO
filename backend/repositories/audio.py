"""Repositorio de audio guías (Supabase como fuente principal)."""

from __future__ import annotations

from typing import Dict, List, Optional

from core.config import settings
from data import mock_data
from repositories.db import get_supabase_client

_TABLE = "audio_guides"
_FIELDS = "id, station_id, title, audio_url, transcript, duration_seconds"


class AudioRepository:
    def get_by_station(self, station_id: str) -> Optional[Dict]:
        if settings.use_database:
            res = (
                get_supabase_client()
                .table(_TABLE)
                .select(_FIELDS)
                .eq("station_id", station_id)
                .order("id")
                .limit(1)
                .execute()
            )
            return res.data[0] if res.data else None
        return next(
            (a for a in mock_data.AUDIO_GUIDES if a["station_id"] == station_id), None
        )


audio_repository = AudioRepository()

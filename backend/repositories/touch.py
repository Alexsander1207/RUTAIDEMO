"""Repositorio de recursos táctiles (Supabase como fuente principal)."""

from __future__ import annotations

from typing import Dict, Optional

from core.config import settings
from data import mock_data
from repositories.db import get_supabase_client

_TABLE = "touch_resources"
_FIELDS = "id, station_id, name, type, touch_allowed, instruction, restriction, material"


class TouchRepository:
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
            (t for t in mock_data.TOUCH_RESOURCES if t["station_id"] == station_id),
            None,
        )


touch_repository = TouchRepository()

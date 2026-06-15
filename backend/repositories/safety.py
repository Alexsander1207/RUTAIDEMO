"""Repositorio de puntos de seguridad (Supabase como fuente principal)."""

from __future__ import annotations

from typing import Dict, List

from core.config import settings
from data import mock_data
from repositories.db import get_supabase_client

_TABLE = "safety_points"


def _row_to_contract(row: Dict) -> Dict:
    return {
        "id": row["id"],
        "station_id": row["station_id"],
        "type": row["type"],
        "title": row["title"],
        "description": row["description"],
        "severity": row["severity"],
        "order": row["order_index"],
    }


class SafetyRepository:
    def list_by_station(self, station_id: str) -> List[Dict]:
        if settings.use_database:
            res = (
                get_supabase_client()
                .table(_TABLE)
                .select("*")
                .eq("station_id", station_id)
                .order("order_index")
                .execute()
            )
            return [_row_to_contract(r) for r in res.data]
        return sorted(
            [s for s in mock_data.SAFETY_POINTS if s["station_id"] == station_id],
            key=lambda s: s["order"],
        )


safety_repository = SafetyRepository()

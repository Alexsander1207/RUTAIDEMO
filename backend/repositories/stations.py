"""Repositorio de estaciones (Supabase como fuente principal)."""

from __future__ import annotations

from typing import Dict, List, Optional

from core.config import settings
from data import mock_data
from repositories.db import get_supabase_client

_TABLE = "stations"


def _row_to_contract(row: Dict) -> Dict:
    """Normaliza una fila de la BD a la forma de contrato (order_index -> order)."""
    return {
        "id": row["id"],
        "code": row["code"],
        "name": row["name"],
        "type": row["type"],
        "order": row["order_index"],
        "short_description": row["short_description"],
        "long_description": row["long_description"],
        "audio_url": row.get("audio_url"),
        "next_station_id": row.get("next_station_id"),
    }


class StationsRepository:
    def list_stations(self) -> List[Dict]:
        if settings.use_database:
            res = (
                get_supabase_client()
                .table(_TABLE)
                .select("*")
                .order("order_index")
                .execute()
            )
            return [_row_to_contract(r) for r in res.data]
        return sorted(mock_data.STATIONS, key=lambda s: s["order"])

    def get_by_id(self, station_id: str) -> Optional[Dict]:
        if settings.use_database:
            res = (
                get_supabase_client()
                .table(_TABLE)
                .select("*")
                .eq("id", station_id)
                .limit(1)
                .execute()
            )
            return _row_to_contract(res.data[0]) if res.data else None
        return next((s for s in mock_data.STATIONS if s["id"] == station_id), None)

    def get_by_code(self, code: str) -> Optional[Dict]:
        if settings.use_database:
            res = (
                get_supabase_client()
                .table(_TABLE)
                .select("*")
                .eq("code", code)
                .limit(1)
                .execute()
            )
            return _row_to_contract(res.data[0]) if res.data else None
        return next((s for s in mock_data.STATIONS if s["code"] == code), None)


stations_repository = StationsRepository()

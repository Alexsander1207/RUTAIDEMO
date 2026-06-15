"""Repositorio de reportes anónimos de barreras.

Supabase como fuente principal (persistente). En modo mock se guarda en
memoria (se reinicia con el proceso). NO se almacenan datos personales.
"""

from __future__ import annotations

import uuid
from datetime import datetime, timezone
from typing import Dict, List

from core.config import settings
from data import mock_data
from repositories.db import get_supabase_client

_TABLE = "barrier_reports"


def _new_id() -> str:
    return f"REP-{uuid.uuid4().hex[:12]}"


class ReportsRepository:
    def create(self, station_id: str, category: str, description: str | None) -> Dict:
        report_id = _new_id()
        if settings.use_database:
            payload = {
                "id": report_id,
                "station_id": station_id,
                "category": category,
                "description": description,
                "status": "open",
            }
            res = get_supabase_client().table(_TABLE).insert(payload).execute()
            return res.data[0]
        record = {
            "id": report_id,
            "station_id": station_id,
            "category": category,
            "description": description,
            "status": "open",
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        mock_data.MOCK_REPORTS.append(record)
        return record

    def list_reports(self) -> List[Dict]:
        if settings.use_database:
            res = (
                get_supabase_client()
                .table(_TABLE)
                .select("*")
                .order("created_at", desc=True)
                .execute()
            )
            return res.data
        return sorted(
            mock_data.MOCK_REPORTS, key=lambda r: r["created_at"], reverse=True
        )


reports_repository = ReportsRepository()

"""Servicio de reportes anónimos de barreras.

* Valida que la estación exista.
* La categoría ya viene validada por el schema (BarrierReportCreate).
* Genera id, created_at y status inicial 'open' (en el repositorio).
* NO solicita ni almacena datos personales.
"""

from __future__ import annotations

from typing import List

from repositories.reports import reports_repository
from repositories.stations import stations_repository
from schemas.models import BarrierReport, BarrierReportCreate
from services.exceptions import StationNotFoundError


class ReportsService:
    def create_report(self, payload: BarrierReportCreate) -> BarrierReport:
        if stations_repository.get_by_id(payload.station_id) is None:
            raise StationNotFoundError(
                f"No existe la estación '{payload.station_id}'."
            )
        row = reports_repository.create(
            station_id=payload.station_id,
            category=payload.category,
            description=payload.description,
        )
        return BarrierReport(**row)

    def list_reports(self) -> List[BarrierReport]:
        return [BarrierReport(**r) for r in reports_repository.list_reports()]


reports_service = ReportsService()

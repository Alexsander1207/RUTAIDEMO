"""Servicio de seguridad contextual."""

from __future__ import annotations

from typing import List

from repositories.safety import safety_repository
from repositories.stations import stations_repository
from schemas.models import SafetyPoint
from services.exceptions import StationNotFoundError


class SafetyService:
    def list_safety(self, station_id: str) -> List[SafetyPoint]:
        if stations_repository.get_by_id(station_id) is None:
            raise StationNotFoundError(f"No existe la estación '{station_id}'.")
        rows = safety_repository.list_by_station(station_id)
        return [SafetyPoint(**s) for s in rows]


safety_service = SafetyService()

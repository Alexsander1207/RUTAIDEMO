"""Servicio de recurso táctil."""

from __future__ import annotations

from repositories.stations import stations_repository
from repositories.touch import touch_repository
from schemas.models import TouchResource
from services.exceptions import NotFoundError, StationNotFoundError


class TouchService:
    def get_touch(self, station_id: str) -> TouchResource:
        if stations_repository.get_by_id(station_id) is None:
            raise StationNotFoundError(f"No existe la estación '{station_id}'.")
        row = touch_repository.get_by_station(station_id)
        if row is None:
            raise NotFoundError(
                f"La estación '{station_id}' no tiene recurso táctil."
            )
        return TouchResource(**row)


touch_service = TouchService()

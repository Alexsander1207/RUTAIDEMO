"""Servicio de estaciones: orquesta repositorios y arma el contexto."""

from __future__ import annotations

from typing import List

from repositories.audio import audio_repository
from repositories.safety import safety_repository
from repositories.stations import stations_repository
from repositories.touch import touch_repository
from schemas.models import (
    AudioGuide,
    SafetyPoint,
    Station,
    StationContext,
    TouchResource,
)
from services.exceptions import StationNotFoundError


class StationsService:
    def list_stations(self) -> List[Station]:
        return [Station(**s) for s in stations_repository.list_stations()]

    def get_station(self, station_id: str) -> Station:
        row = stations_repository.get_by_id(station_id)
        if row is None:
            raise StationNotFoundError(f"No existe la estación '{station_id}'.")
        return Station(**row)

    def get_station_by_code(self, code: str) -> Station:
        row = stations_repository.get_by_code(code)
        if row is None:
            raise StationNotFoundError(f"No existe una estación con código '{code}'.")
        return Station(**row)

    def get_context(self, station_id: str) -> StationContext:
        station = self.get_station(station_id)

        audio_row = audio_repository.get_by_station(station_id)
        safety_rows = safety_repository.list_by_station(station_id)
        touch_row = touch_repository.get_by_station(station_id)

        return StationContext(
            station=station,
            audio=AudioGuide(**audio_row) if audio_row else None,
            safety_points=[SafetyPoint(**s) for s in safety_rows],
            touch_resource=TouchResource(**touch_row) if touch_row else None,
        )


stations_service = StationsService()

"""Rutas de estaciones y su contexto accesible."""

from __future__ import annotations

from typing import List

from fastapi import APIRouter

from schemas.models import (
    AudioGuide,
    SafetyPoint,
    Station,
    StationContext,
    TouchResource,
)
from services.audio import audio_service
from services.safety import safety_service
from services.stations import stations_service
from services.touch import touch_service

router = APIRouter(prefix="/api/stations", tags=["stations"])


@router.get("", response_model=List[Station])
def list_stations() -> List[Station]:
    return stations_service.list_stations()


# Definida antes que /{station_id} para evitar colisión de rutas.
@router.get("/by-code/{code}", response_model=Station)
def get_station_by_code(code: str) -> Station:
    return stations_service.get_station_by_code(code)


@router.get("/{station_id}", response_model=Station)
def get_station(station_id: str) -> Station:
    return stations_service.get_station(station_id)


@router.get("/{station_id}/context", response_model=StationContext)
def get_station_context(station_id: str) -> StationContext:
    return stations_service.get_context(station_id)


@router.get("/{station_id}/audio", response_model=AudioGuide)
def get_station_audio(station_id: str) -> AudioGuide:
    return audio_service.get_audio(station_id)


@router.get("/{station_id}/safety", response_model=List[SafetyPoint])
def get_station_safety(station_id: str) -> List[SafetyPoint]:
    return safety_service.list_safety(station_id)


@router.get("/{station_id}/touch", response_model=TouchResource)
def get_station_touch(station_id: str) -> TouchResource:
    return touch_service.get_touch(station_id)

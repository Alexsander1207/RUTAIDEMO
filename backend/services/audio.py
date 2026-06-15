"""Servicio de audio guía."""

from __future__ import annotations

from repositories.audio import audio_repository
from repositories.stations import stations_repository
from schemas.models import AudioGuide
from services.exceptions import NotFoundError, StationNotFoundError


class AudioService:
    def get_audio(self, station_id: str) -> AudioGuide:
        if stations_repository.get_by_id(station_id) is None:
            raise StationNotFoundError(f"No existe la estación '{station_id}'.")
        row = audio_repository.get_by_station(station_id)
        if row is None:
            raise NotFoundError(
                f"La estación '{station_id}' no tiene audio guía."
            )
        return AudioGuide(**row)


audio_service = AudioService()

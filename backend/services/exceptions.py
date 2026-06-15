"""Excepciones de dominio para la capa de servicios.

Las rutas las traducen a respuestas HTTP (ver main.py). Mantienen los
servicios desacoplados de FastAPI.
"""

from __future__ import annotations


class NotFoundError(Exception):
    """El recurso solicitado no existe."""


class StationNotFoundError(NotFoundError):
    """La estación indicada no existe."""

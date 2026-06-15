"""Contratos (schemas Pydantic) de la API de RUTAIDEMO.

Estos modelos definen el contrato público de la API. Las columnas de la
base usan `order_index`; el contrato lo expone como `order`. El mapeo se
hace en la capa de repositorios para que servicios y rutas trabajen
siempre con la misma forma normalizada.
"""

from __future__ import annotations

from datetime import datetime
from typing import List, Literal, Optional

from pydantic import BaseModel, Field

# --- Enumeraciones controladas ---------------------------------------

ReportCategory = Literal[
    "signage_missing",
    "audio_not_working",
    "unclear_route",
    "needed_assistance",
    "other",
]

ReportStatus = Literal["open", "in_review", "resolved", "dismissed"]

AssistantIntent = Literal[
    "where_am_i",
    "short_version",
    "touch_allowed",
    "touch_restricted",
    "safety",
    "next_station",
    "need_help",
]


# --- Catálogo ---------------------------------------------------------

class Station(BaseModel):
    id: str
    code: str
    name: str
    type: str
    order: int
    short_description: str
    long_description: str
    audio_url: Optional[str] = None
    next_station_id: Optional[str] = None


class AudioGuide(BaseModel):
    id: str
    station_id: str
    title: str
    audio_url: Optional[str] = None
    transcript: str
    duration_seconds: Optional[int] = None


class SafetyPoint(BaseModel):
    id: str
    station_id: str
    type: str
    title: str
    description: str
    severity: str
    order: int


class TouchResource(BaseModel):
    id: str
    station_id: str
    name: str
    type: str
    touch_allowed: bool
    instruction: str
    restriction: Optional[str] = None
    material: Optional[str] = None


class StationContext(BaseModel):
    station: Station
    audio: Optional[AudioGuide] = None
    safety_points: List[SafetyPoint] = Field(default_factory=list)
    touch_resource: Optional[TouchResource] = None


# --- Reportes anónimos ------------------------------------------------

class BarrierReportCreate(BaseModel):
    """Payload de creación. NO admite datos personales por diseño."""

    station_id: str
    category: ReportCategory
    description: Optional[str] = Field(default=None, max_length=1000)


class BarrierReport(BaseModel):
    id: str
    station_id: str
    category: ReportCategory
    description: Optional[str] = None
    status: ReportStatus
    created_at: datetime


# --- Asistente guiado por botones ------------------------------------

class AssistantRequest(BaseModel):
    station_id: str
    intent: AssistantIntent


class AssistantResponse(BaseModel):
    station_id: str
    intent: AssistantIntent
    response_text: str
    source: str
    can_speak: bool


# --- Salud ------------------------------------------------------------

class HealthResponse(BaseModel):
    status: str
    app_env: str
    data_source: str
    use_database: bool
    supabase_configured: bool

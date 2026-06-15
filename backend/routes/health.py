"""Endpoint de salud."""

from __future__ import annotations

from fastapi import APIRouter

from core.config import settings
from schemas.models import HealthResponse

router = APIRouter(prefix="/api", tags=["health"])


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(
        status="ok",
        app_env=settings.app_env,
        data_source="supabase" if settings.use_database else "mock",
        use_database=settings.use_database,
        supabase_configured=bool(settings.supabase_url and settings.supabase_key),
    )

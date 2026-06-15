"""Ruta del asistente guiado por botones (intents controlados)."""

from __future__ import annotations

from fastapi import APIRouter

from schemas.models import AssistantRequest, AssistantResponse
from services.assistant import assistant_service

router = APIRouter(prefix="/api/assistant", tags=["assistant"])


@router.post("/respond", response_model=AssistantResponse)
def respond(payload: AssistantRequest) -> AssistantResponse:
    return assistant_service.respond(payload)

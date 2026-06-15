"""Rutas de reportes anónimos de barreras."""

from __future__ import annotations

from typing import List

from fastapi import APIRouter, status

from schemas.models import BarrierReport, BarrierReportCreate
from services.reports import reports_service

router = APIRouter(prefix="/api/reports", tags=["reports"])


@router.post("", response_model=BarrierReport, status_code=status.HTTP_201_CREATED)
def create_report(payload: BarrierReportCreate) -> BarrierReport:
    return reports_service.create_report(payload)


@router.get("", response_model=List[BarrierReport])
def list_reports() -> List[BarrierReport]:
    return reports_service.list_reports()

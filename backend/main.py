"""RUTAIDEMO · API FastAPI.

PWA de turismo inclusivo para personas con discapacidad visual o baja
visión. Supabase/PostgreSQL es la fuente principal de datos
(USE_DATABASE=true); los mocks locales son el respaldo (USE_DATABASE=false).

Arquitectura por capas: rutas -> servicios -> repositorios.
Las rutas nunca acceden a Supabase directamente.
"""

from __future__ import annotations

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from core.config import settings
from routes.assistant import router as assistant_router
from routes.health import router as health_router
from routes.reports import router as reports_router
from routes.stations import router as stations_router
from services.exceptions import NotFoundError

logger = logging.getLogger("rutaidemo")
logging.basicConfig(level=logging.INFO)


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Falla rápido si USE_DATABASE=true y faltan variables.
    settings.validate()
    # Resumen seguro: nunca imprime claves reales.
    logger.info("RUTAIDEMO config: %s", settings.safe_summary())
    yield


app = FastAPI(
    title="RUTAIDEMO API",
    version="0.1.0",
    description="Backend de la demo de turismo inclusivo RUTAIDEMO.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.exception_handler(NotFoundError)
async def _not_found_handler(_: Request, exc: NotFoundError) -> JSONResponse:
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND, content={"detail": str(exc)}
    )


app.include_router(health_router)
app.include_router(stations_router)
app.include_router(reports_router)
app.include_router(assistant_router)


@app.get("/", tags=["root"])
def root() -> dict:
    return {
        "name": "RUTAIDEMO API",
        "docs": "/docs",
        "health": "/api/health",
        "data_source": "supabase" if settings.use_database else "mock",
    }

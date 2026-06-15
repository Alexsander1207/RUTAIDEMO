"""Configuración central de RUTAIDEMO backend.

Lee variables de entorno (vía .env) y decide la fuente de datos:

* USE_DATABASE=true  -> Supabase / PostgreSQL (fuente principal).
* USE_DATABASE=false -> mocks locales (respaldo / desarrollo).

Si USE_DATABASE=true y faltan variables necesarias, se levanta un error
claro al validar. Nunca se imprimen claves reales: usa `safe_summary()`.
"""

from __future__ import annotations

import os
from functools import lru_cache
from typing import List

from dotenv import load_dotenv

# Carga backend/.env si existe (no se versiona).
load_dotenv()


def _as_bool(value: str | None, default: bool = False) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


class Settings:
    """Configuración tipada leída del entorno."""

    def __init__(self) -> None:
        self.app_env: str = os.getenv("APP_ENV", "development").strip()
        self.use_database: bool = _as_bool(os.getenv("USE_DATABASE"), default=False)

        self.supabase_url: str = os.getenv("SUPABASE_URL", "").strip()
        self.supabase_anon_key: str = os.getenv("SUPABASE_ANON_KEY", "").strip()
        self.supabase_service_role_key: str = os.getenv(
            "SUPABASE_SERVICE_ROLE_KEY", ""
        ).strip()
        self.database_url: str = os.getenv("DATABASE_URL", "").strip()

        raw_cors = os.getenv(
            "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
        )
        self.cors_origins: List[str] = [
            origin.strip() for origin in raw_cors.split(",") if origin.strip()
        ]

    # -- Claves -------------------------------------------------------
    @property
    def supabase_key(self) -> str:
        """Clave usada por el backend.

        Prioriza la service role (omite RLS); si no está, usa la
        publishable/anon (requiere políticas RLS de lectura/inserción).
        """
        return self.supabase_service_role_key or self.supabase_anon_key

    @property
    def using_service_role(self) -> bool:
        return bool(self.supabase_service_role_key)

    # -- Validación ---------------------------------------------------
    @property
    def missing_database_vars(self) -> List[str]:
        missing: List[str] = []
        if not self.supabase_url:
            missing.append("SUPABASE_URL")
        if not self.supabase_key:
            missing.append("SUPABASE_SERVICE_ROLE_KEY o SUPABASE_ANON_KEY")
        return missing

    def validate(self) -> None:
        """Falla rápido si el modo activo no tiene lo que necesita."""
        if self.use_database and self.missing_database_vars:
            raise RuntimeError(
                "USE_DATABASE=true pero faltan variables requeridas: "
                + ", ".join(self.missing_database_vars)
                + ". Configura backend/.env (ver .env.example) o usa "
                "USE_DATABASE=false para modo mock."
            )

    # -- Diagnóstico seguro (sin secretos) ----------------------------
    def safe_summary(self) -> dict:
        """Resumen seguro para logs/health: nunca expone claves."""
        return {
            "app_env": self.app_env,
            "data_source": "supabase" if self.use_database else "mock",
            "use_database": self.use_database,
            "supabase_url_set": bool(self.supabase_url),
            "supabase_key_set": bool(self.supabase_key),
            "supabase_key_kind": (
                "service_role"
                if self.using_service_role
                else ("anon" if self.supabase_anon_key else "none")
            ),
            "database_url_set": bool(self.database_url),
            "cors_origins": self.cors_origins,
        }


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

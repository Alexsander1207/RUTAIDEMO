"""Acceso a Supabase para la capa de repositorios.

El cliente se crea de forma perezosa y cacheada. `supabase` solo se
importa cuando USE_DATABASE=true, de modo que el modo mock no depende
del paquete.
"""

from __future__ import annotations

from functools import lru_cache
from typing import TYPE_CHECKING

from core.config import settings

if TYPE_CHECKING:  # pragma: no cover
    from supabase import Client


@lru_cache
def get_supabase_client() -> "Client":
    if not settings.supabase_url or not settings.supabase_key:
        raise RuntimeError(
            "Supabase no está configurado: faltan SUPABASE_URL y/o una clave "
            "(SUPABASE_SERVICE_ROLE_KEY o SUPABASE_ANON_KEY)."
        )
    from supabase import create_client

    return create_client(settings.supabase_url, settings.supabase_key)

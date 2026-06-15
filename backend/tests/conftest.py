"""Configuración de pruebas: fuerza modo mock (USE_DATABASE=false).

Se establece el entorno ANTES de importar la app, para que la
configuración cacheada arranque en modo mock y no requiera Supabase.
"""

import os

# Debe ejecutarse antes de cualquier import de la app.
os.environ["USE_DATABASE"] = "false"
os.environ["APP_ENV"] = "test"

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402


@pytest.fixture(scope="session")
def client():
    from main import app

    with TestClient(app) as test_client:
        yield test_client

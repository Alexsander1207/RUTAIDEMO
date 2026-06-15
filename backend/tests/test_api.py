"""Pruebas de la API de RUTAIDEMO en modo mock (USE_DATABASE=false).

Cubren: health, estaciones, by-code, contexto, audio, safety, touch,
asistente (todos los intents) y reportes anónimos (válidos e inválidos).
"""

from __future__ import annotations

import pytest

ASSISTANT_INTENTS = [
    "where_am_i",
    "short_version",
    "touch_allowed",
    "touch_restricted",
    "safety",
    "next_station",
    "need_help",
]


# --- Health -----------------------------------------------------------

def test_health(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["use_database"] is False
    assert body["data_source"] == "mock"


# --- Estaciones -------------------------------------------------------

def test_list_stations(client):
    res = client.get("/api/stations")
    assert res.status_code == 200
    stations = res.json()
    assert len(stations) == 3
    # Ordenadas por 'order'.
    assert [s["order"] for s in stations] == [1, 2, 3]
    assert {s["id"] for s in stations} == {"EST-001", "EST-002", "EST-003"}


@pytest.mark.parametrize(
    "station_id,code,next_id",
    [
        ("EST-001", "001", "EST-002"),
        ("EST-002", "002", "EST-003"),
        ("EST-003", "003", None),
    ],
)
def test_get_station(client, station_id, code, next_id):
    res = client.get(f"/api/stations/{station_id}")
    assert res.status_code == 200
    body = res.json()
    assert body["id"] == station_id
    assert body["code"] == code
    assert body["next_station_id"] == next_id


def test_get_station_not_found(client):
    res = client.get("/api/stations/EST-999")
    assert res.status_code == 404


@pytest.mark.parametrize(
    "code,station_id", [("001", "EST-001"), ("002", "EST-002"), ("003", "EST-003")]
)
def test_get_station_by_code(client, code, station_id):
    res = client.get(f"/api/stations/by-code/{code}")
    assert res.status_code == 200
    assert res.json()["id"] == station_id


# --- Contexto ---------------------------------------------------------

def test_context_est_002(client):
    res = client.get("/api/stations/EST-002/context")
    assert res.status_code == 200
    ctx = res.json()
    assert ctx["station"]["id"] == "EST-002"
    assert ctx["audio"]["station_id"] == "EST-002"
    assert len(ctx["safety_points"]) >= 1
    # EST-002 tiene el recurso táctil más completo.
    touch = ctx["touch_resource"]
    assert touch is not None
    assert touch["restriction"]
    assert touch["material"]


# --- Audio / Safety / Touch ------------------------------------------

def test_audio_est_002(client):
    res = client.get("/api/stations/EST-002/audio")
    assert res.status_code == 200
    body = res.json()
    assert body["station_id"] == "EST-002"
    assert body["transcript"]


def test_safety_est_002(client):
    res = client.get("/api/stations/EST-002/safety")
    assert res.status_code == 200
    points = res.json()
    assert isinstance(points, list)
    assert all(p["station_id"] == "EST-002" for p in points)


def test_touch_est_002(client):
    res = client.get("/api/stations/EST-002/touch")
    assert res.status_code == 200
    assert res.json()["station_id"] == "EST-002"


# --- Asistente --------------------------------------------------------

@pytest.mark.parametrize("intent", ASSISTANT_INTENTS)
def test_assistant_intents(client, intent):
    res = client.post(
        "/api/assistant/respond",
        json={"station_id": "EST-002", "intent": intent},
    )
    assert res.status_code == 200
    body = res.json()
    assert body["station_id"] == "EST-002"
    assert body["intent"] == intent
    assert body["response_text"].strip()
    assert isinstance(body["can_speak"], bool)


def test_assistant_invalid_intent(client):
    res = client.post(
        "/api/assistant/respond",
        json={"station_id": "EST-002", "intent": "free_chat"},
    )
    assert res.status_code == 422


def test_assistant_invalid_station(client):
    res = client.post(
        "/api/assistant/respond",
        json={"station_id": "EST-999", "intent": "where_am_i"},
    )
    assert res.status_code == 404


# --- Reportes anónimos ------------------------------------------------

def test_report_valid(client):
    res = client.post(
        "/api/reports",
        json={
            "station_id": "EST-001",
            "category": "signage_missing",
            "description": "Faltaba referencia táctil en el acceso.",
        },
    )
    assert res.status_code == 201
    body = res.json()
    assert body["id"]
    assert body["station_id"] == "EST-001"
    assert body["category"] == "signage_missing"
    assert body["status"] == "open"
    assert body["created_at"]


def test_report_without_description(client):
    res = client.post(
        "/api/reports",
        json={"station_id": "EST-003", "category": "other"},
    )
    assert res.status_code == 201
    assert res.json()["description"] is None


def test_report_invalid_station(client):
    res = client.post(
        "/api/reports",
        json={"station_id": "EST-999", "category": "other"},
    )
    assert res.status_code == 404


def test_report_invalid_category(client):
    res = client.post(
        "/api/reports",
        json={"station_id": "EST-001", "category": "no_existe"},
    )
    assert res.status_code == 422


def test_list_reports(client):
    # Crea uno y verifica que aparece en el listado.
    client.post(
        "/api/reports",
        json={"station_id": "EST-002", "category": "audio_not_working"},
    )
    res = client.get("/api/reports")
    assert res.status_code == 200
    reports = res.json()
    assert isinstance(reports, list)
    assert any(r["category"] == "audio_not_working" for r in reports)

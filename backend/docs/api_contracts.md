# Contratos de la API · RUTAIDEMO

Base URL: `/` · Prefijo de API: `/api`. Documentación viva en `/docs`.

> Nota de mapeo: en la base la columna es `order_index`; el contrato la
> expone como `order`.

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/health` | Estado y fuente de datos activa |
| GET | `/api/stations` | Lista de estaciones (ordenadas) |
| GET | `/api/stations/{station_id}` | Estación por id |
| GET | `/api/stations/by-code/{code}` | Estación por código |
| GET | `/api/stations/{station_id}/context` | Estación + audio + safety + touch |
| GET | `/api/stations/{station_id}/audio` | Audio guía de la estación |
| GET | `/api/stations/{station_id}/safety` | Puntos de seguridad |
| GET | `/api/stations/{station_id}/touch` | Recurso táctil |
| POST | `/api/reports` | Crear reporte anónimo |
| GET | `/api/reports` | Listar reportes |
| POST | `/api/assistant/respond` | Respuesta del asistente guiado |

Errores: estación/recurso inexistente → **404**; enum inválido → **422**.

## Modelos

### Station
```json
{
  "id": "EST-002",
  "code": "002",
  "name": "Patrimonio sensorial",
  "type": "sensory",
  "order": 2,
  "short_description": "…",
  "long_description": "…",
  "audio_url": "/audio/est-002.mp3",
  "next_station_id": "EST-003"
}
```

### StationContext
```json
{
  "station": { "...": "Station" },
  "audio": { "...": "AudioGuide | null" },
  "safety_points": [ { "...": "SafetyPoint" } ],
  "touch_resource": { "...": "TouchResource | null" }
}
```

### AudioGuide
```json
{
  "id": "AUD-002",
  "station_id": "EST-002",
  "title": "…",
  "audio_url": "/audio/est-002.mp3",
  "transcript": "…",
  "duration_seconds": 61
}
```

### SafetyPoint
```json
{
  "id": "SAF-002-1",
  "station_id": "EST-002",
  "type": "obstacle",
  "title": "…",
  "description": "…",
  "severity": "medium",
  "order": 1
}
```

### TouchResource
```json
{
  "id": "TOU-002",
  "station_id": "EST-002",
  "name": "Réplica táctil del patrimonio",
  "type": "scale_replica",
  "touch_allowed": true,
  "instruction": "…",
  "restriction": "No te apoyes con todo el peso…",
  "material": "Resina resistente con acabado mate"
}
```

### BarrierReportCreate (entrada de `POST /api/reports`)
```json
{
  "station_id": "EST-002",
  "category": "unclear_route",
  "description": "opcional, sin datos personales"
}
```
- `category` ∈ `signage_missing` · `audio_not_working` · `unclear_route`
  · `needed_assistance` · `other`.
- `description` opcional (máx. 1000). **No se admiten datos personales.**

### BarrierReport (salida)
```json
{
  "id": "REP-xxxxxxxxxxxx",
  "station_id": "EST-002",
  "category": "unclear_route",
  "description": "…",
  "status": "open",
  "created_at": "2026-06-15T18:30:00Z"
}
```
- El backend genera `id`, `created_at` y `status` inicial `open`.
- `status` ∈ `open` · `in_review` · `resolved` · `dismissed`.

### AssistantRequest / AssistantResponse
```json
// request
{ "station_id": "EST-002", "intent": "where_am_i" }

// response
{
  "station_id": "EST-002",
  "intent": "where_am_i",
  "response_text": "Estás en la estación 2: Patrimonio sensorial…",
  "source": "station_context",
  "can_speak": true
}
```
- `intent` ∈ `where_am_i` · `short_version` · `touch_allowed` ·
  `touch_restricted` · `safety` · `next_station` · `need_help`.
- El asistente solo responde a estos intents (no es chatbot libre).

### HealthResponse
```json
{
  "status": "ok",
  "app_env": "development",
  "data_source": "supabase",
  "use_database": true,
  "supabase_configured": true
}
```

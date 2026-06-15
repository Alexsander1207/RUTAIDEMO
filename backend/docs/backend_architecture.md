# Arquitectura del backend · RUTAIDEMO

RUTAIDEMO es la demo limpia de RUTAI: una PWA de turismo inclusivo para
personas con discapacidad visual o baja visión. Este backend (FastAPI)
sirve el contenido del recorrido accesible y recibe reportes anónimos de
barreras.

**Supabase / PostgreSQL es la fuente principal de datos.** Los mocks
locales son únicamente un respaldo para desarrollo o emergencia.

## Capas

```
HTTP (rutas)  ->  servicios  ->  repositorios  ->  Supabase | mock
```

- **routes/** — Endpoints FastAPI. No acceden a Supabase directamente;
  solo llaman servicios.
- **services/** — Lógica de negocio y validaciones (p. ej. verificar que
  la estación existe, construir el `StationContext`, derivar respuestas
  del asistente). Independientes de FastAPI; levantan excepciones de
  dominio (`services/exceptions.py`).
- **repositories/** — Único punto que decide la fuente de datos según
  `USE_DATABASE`. Normalizan filas a la forma de contrato
  (`order_index` → `order`).
- **schemas/** — Contratos Pydantic (entrada/salida de la API).
- **data/** — Datos mock (espejo de los seeds) y almacén en memoria de
  reportes para modo mock.
- **core/** — Configuración (`config.py`).
- **docs/sql/** — SQL canónico (esquema + seeds).

## Selección de fuente de datos

`core/config.py` lee las variables de entorno y expone `settings`:

| `USE_DATABASE` | Fuente | Persistencia de reportes |
|----------------|--------|--------------------------|
| `true` (objetivo) | Supabase / PostgreSQL | Persistente |
| `false` (fallback) | Mocks locales (`data/mock_data.py`) | En memoria (se pierde al reiniciar) |

- Si `USE_DATABASE=true` y faltan `SUPABASE_URL` o una clave
  (`SUPABASE_SERVICE_ROLE_KEY` **o** `SUPABASE_ANON_KEY`), el backend
  **falla al iniciar** con un mensaje claro (`settings.validate()` en el
  `lifespan`).
- El cliente Supabase (`repositories/db.py`) se crea de forma perezosa y
  cacheada; `supabase` solo se importa cuando `USE_DATABASE=true`, por lo
  que el modo mock no depende del paquete.
- Prioridad de clave: `SUPABASE_SERVICE_ROLE_KEY` (omite RLS, recomendado
  para el backend en producción) y, si no está, `SUPABASE_ANON_KEY`
  (requiere las políticas RLS de lectura/inserción).

## Manejo de errores

- `StationNotFoundError` / `NotFoundError` → HTTP **404** (manejador en
  `main.py`).
- Enums inválidos (categoría de reporte, intent del asistente) → HTTP
  **422** automáticamente vía Pydantic (`Literal`).

## Privacidad — datos personales NO recolectados

Por diseño, el backend **no** solicita ni almacena: nombre, DNI, correo,
teléfono, ubicación personal precisa ni datos sensibles. Los reportes de
barreras son **anónimos**: solo `station_id`, `category`, `description`
(texto libre opcional, sin PII), `status` y `created_at`.

## Asistente guiado

El asistente (`POST /api/assistant/respond`) **no es un chatbot libre**.
Solo acepta 7 intents controlados y responde con información validada:

1. Si existe un `assistant_script` para `(station_id, intent)`, lo usa.
2. Si no, deriva una respuesta del contexto de la estación
   (audio/safety/touch/next). Nunca inventa rutas, nunca pide datos
   personales y nunca reemplaza al guía humano.

## Ejecución

```powershell
# Instalar (incluye pytest):
.\venv\Scripts\python.exe -m pip install -r requirements.txt -r requirements-dev.txt

# Pruebas (modo mock, no requiere Supabase):
.\venv\Scripts\python.exe -m pytest

# Levantar el backend (lee backend/.env):
.\venv\Scripts\python.exe -m uvicorn main:app --reload
```

`GET /` y `GET /api/health` informan la fuente de datos activa.
Documentación interactiva en `/docs`.

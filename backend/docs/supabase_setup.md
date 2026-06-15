# Supabase setup · RUTAIDEMO

Supabase / PostgreSQL es la **fuente principal** de datos de RUTAIDEMO.

## Proyecto

- **Nombre:** `RUTAI`
- **Ref / project_id:** `wftdgwkzzvdstbehmlmd`
- **URL:** `https://wftdgwkzzvdstbehmlmd.supabase.co`
- **Región:** `us-east-1` · **Postgres:** 17

> El esquema fue alineado a la especificación de RUTAIDEMO (se
> reemplazaron tablas previas y se añadió `assistant_scripts`).

## Esquema y seeds

SQL canónico versionado en `docs/sql/`:

- `001_initial_schema.sql` — tablas, índices, checks y RLS.
- `002_seed_demo_data.sql` — datos demo (EST-001/002/003).

Aplicado en Supabase como migraciones:

- `rutaidemo_initial_schema` (DDL)
- seeds vía SQL de datos.

### Tablas

| Tabla | Filas seed | Notas |
|-------|-----------:|-------|
| `stations` | 3 | EST-001 → EST-002 → EST-003 (FK `next_station_id`) |
| `audio_guides` | 3 | una por estación, con `transcript` |
| `safety_points` | 6 | 2 por estación, `severity` (`info`/`low`/`medium`/`high`) |
| `touch_resources` | 3 | EST-002 es el más completo (con `restriction` + `material`) |
| `assistant_scripts` | 19 | respuestas validadas por `(station_id, intent)` |
| `barrier_reports` | 0 | se crean en runtime; **anónimos** |

### Restricciones (checks)

- `barrier_reports.category` ∈ `signage_missing`, `audio_not_working`,
  `unclear_route`, `needed_assistance`, `other`.
- `barrier_reports.status` ∈ `open`, `in_review`, `resolved`, `dismissed`.
- `assistant_scripts.intent` ∈ `where_am_i`, `short_version`,
  `touch_allowed`, `touch_restricted`, `safety`, `next_station`,
  `need_help`.

## RLS (Row Level Security)

RLS está **habilitado en todas las tablas**. Políticas de la demo:

- Catálogo (`stations`, `audio_guides`, `safety_points`,
  `touch_resources`, `assistant_scripts`): **lectura pública** (contenido
  no sensible).
- `barrier_reports`: **inserción pública** (reportes anónimos) y
  **lectura pública** (no contienen datos personales).

### Endurecimiento en producción

El linter de Supabase marca `public_insert_barrier_reports`
(`WITH CHECK (true)`) como permisiva: es **intencional** para permitir
reportes anónimos en la demo. Para producción:

1. Usar `SUPABASE_SERVICE_ROLE_KEY` en el backend (omite RLS).
2. Eliminar `public_read_barrier_reports` para que los reportes solo se
   listen vía backend (service_role).
3. Mantener (o acotar con rate-limiting en el borde) la inserción anónima.

## Variables de entorno

Copiar `.env.example` a `backend/.env` (este último **no se versiona**):

```env
APP_ENV=development
USE_DATABASE=true
SUPABASE_URL=https://wftdgwkzzvdstbehmlmd.supabase.co
SUPABASE_ANON_KEY=<clave publicable / anon>
SUPABASE_SERVICE_ROLE_KEY=<service role, recomendado en backend>
DATABASE_URL=
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

- El backend usa `SUPABASE_SERVICE_ROLE_KEY` si está presente; si no, usa
  `SUPABASE_ANON_KEY`.
- La clave **service role es secreta**: nunca se versiona ni se imprime.
  No se puede obtener vía MCP; pégala manualmente en `backend/.env` para
  producción.

## Prueba de persistencia (criterio de "conectado")

```powershell
.\venv\Scripts\python.exe -m uvicorn main:app   # levantar
# POST /api/reports  -> guarda el id
# GET  /api/reports  -> aparece
# Ctrl+C (reiniciar)
.\venv\Scripts\python.exe -m uvicorn main:app
# GET /api/reports   -> el reporte SIGUE presente  => Supabase conectado
```

Verificado el 2026-06-15 con `USE_DATABASE=true`: un reporte creado
persistió tras reiniciar el backend (ver `reporte final`).

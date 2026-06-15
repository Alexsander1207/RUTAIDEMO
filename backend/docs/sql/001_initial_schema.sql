-- =====================================================================
-- RUTAIDEMO · 001_initial_schema.sql
-- Esquema inicial para Supabase / PostgreSQL.
--
-- RUTAIDEMO es la demo limpia de RUTAI: una PWA de turismo inclusivo
-- para personas con discapacidad visual o baja visión.
--
-- PRINCIPIOS:
--   * Supabase/PostgreSQL es la fuente principal de datos.
--   * NO se almacenan datos personales (nombre, DNI, correo, teléfono,
--     ubicación precisa, ni datos sensibles).
--   * Los reportes de barreras son ANÓNIMOS.
--
-- Este archivo es idempotente: puede re-ejecutarse de forma segura.
-- Aplicado en el proyecto Supabase "RUTAI" (ref: wftdgwkzzvdstbehmlmd)
-- como migración `rutaidemo_initial_schema`.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Limpieza (orden inverso por dependencias de claves foráneas)
-- ---------------------------------------------------------------------
drop table if exists assistant_scripts cascade;
drop table if exists barrier_reports cascade;
drop table if exists touch_resources cascade;
drop table if exists safety_points cascade;
drop table if exists audio_guides cascade;
drop table if exists stations cascade;

-- ---------------------------------------------------------------------
-- 1. stations · estaciones del recorrido accesible
-- ---------------------------------------------------------------------
create table stations (
    id               text primary key,
    code             text unique not null,
    name             text not null,
    type             text not null,
    order_index      integer not null,
    short_description text not null,
    long_description text not null,
    audio_url        text,
    next_station_id  text references stations(id),
    created_at       timestamptz not null default now(),
    updated_at       timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2. audio_guides · audio guía + transcripción por estación
-- ---------------------------------------------------------------------
create table audio_guides (
    id               text primary key,
    station_id       text not null references stations(id),
    title            text not null,
    audio_url        text,
    transcript       text not null,
    duration_seconds integer,
    created_at       timestamptz not null default now(),
    updated_at       timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 3. safety_points · seguridad contextual por estación
-- ---------------------------------------------------------------------
create table safety_points (
    id          text primary key,
    station_id  text not null references stations(id),
    type        text not null,
    title       text not null,
    description text not null,
    severity    text not null default 'info',
    order_index integer not null default 1,
    created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 4. touch_resources · recurso táctil por estación
-- ---------------------------------------------------------------------
create table touch_resources (
    id            text primary key,
    station_id    text not null references stations(id),
    name          text not null,
    type          text not null,
    touch_allowed boolean not null default true,
    instruction   text not null,
    restriction   text,
    material      text,
    created_at    timestamptz not null default now(),
    updated_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 5. barrier_reports · reportes ANÓNIMOS de barreras de accesibilidad
--    No se guardan datos personales de ningún tipo.
-- ---------------------------------------------------------------------
create table barrier_reports (
    id          text primary key,
    station_id  text not null references stations(id),
    category    text not null,
    description text,
    status      text not null default 'open',
    created_at  timestamptz not null default now(),
    constraint barrier_reports_category_check
        check (category in (
            'signage_missing',
            'audio_not_working',
            'unclear_route',
            'needed_assistance',
            'other'
        )),
    constraint barrier_reports_status_check
        check (status in (
            'open',
            'in_review',
            'resolved',
            'dismissed'
        ))
);

-- ---------------------------------------------------------------------
-- 6. assistant_scripts · respuestas validadas del asistente guiado
--    El asistente NO es un chatbot libre: solo intents controlados.
-- ---------------------------------------------------------------------
create table assistant_scripts (
    id            text primary key,
    station_id    text not null references stations(id),
    intent        text not null,
    response_text text not null,
    source        text default 'station_context',
    can_speak     boolean default true,
    created_at    timestamptz not null default now(),
    constraint assistant_scripts_intent_check
        check (intent in (
            'where_am_i',
            'short_version',
            'touch_allowed',
            'touch_restricted',
            'safety',
            'next_station',
            'need_help'
        ))
);

-- ---------------------------------------------------------------------
-- Índices
-- ---------------------------------------------------------------------
create index idx_stations_code            on stations(code);
create index idx_audio_guides_station_id  on audio_guides(station_id);
create index idx_safety_points_station_id on safety_points(station_id);
create index idx_touch_resources_station_id on touch_resources(station_id);
create index idx_barrier_reports_station_id on barrier_reports(station_id);
create index idx_barrier_reports_created_at on barrier_reports(created_at);
create index idx_barrier_reports_category  on barrier_reports(category);
create index idx_assistant_scripts_station_id on assistant_scripts(station_id);
create index idx_assistant_scripts_intent  on assistant_scripts(intent);

-- ---------------------------------------------------------------------
-- Row Level Security (RLS)
--
-- El backend FastAPI media todo el acceso. Para la demo se habilitan
-- políticas explícitas:
--   * Catálogo (stations, audio_guides, safety_points, touch_resources,
--     assistant_scripts): lectura pública (contenido no sensible).
--   * barrier_reports: inserción pública (reportes anónimos) y lectura
--     pública (los reportes NO contienen datos personales).
--
-- ENDURECIMIENTO EN PRODUCCIÓN:
--   Usar SUPABASE_SERVICE_ROLE_KEY en el backend (omite RLS) y restringir
--   la lectura de barrier_reports a service_role eliminando la política
--   public_read_barrier_reports.
-- ---------------------------------------------------------------------
alter table stations          enable row level security;
alter table audio_guides      enable row level security;
alter table safety_points     enable row level security;
alter table touch_resources   enable row level security;
alter table barrier_reports   enable row level security;
alter table assistant_scripts enable row level security;

create policy "public_read_stations"          on stations          for select using (true);
create policy "public_read_audio_guides"      on audio_guides      for select using (true);
create policy "public_read_safety_points"     on safety_points     for select using (true);
create policy "public_read_touch_resources"   on touch_resources   for select using (true);
create policy "public_read_assistant_scripts" on assistant_scripts for select using (true);

create policy "public_insert_barrier_reports" on barrier_reports for insert with check (true);
create policy "public_read_barrier_reports"   on barrier_reports for select using (true);

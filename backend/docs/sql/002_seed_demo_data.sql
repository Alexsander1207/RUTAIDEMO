-- =====================================================================
-- RUTAIDEMO · 002_seed_demo_data.sql
-- Datos demo iniciales (seeds) para el recorrido accesible.
--
-- Recorrido de 3 estaciones:
--   EST-001  Bienvenida y orientación   (orientation) -> EST-002
--   EST-002  Patrimonio sensorial       (sensory)     -> EST-003
--   EST-003  Seguridad, reporte y cierre (closure)    -> (fin)
--
-- EST-002 contiene el recurso táctil más completo.
-- NO contiene datos personales. Los reportes se crean en runtime.
--
-- Idempotente: limpia las tablas de contenido antes de insertar.
-- (No borra barrier_reports para no perder reportes reales.)
-- =====================================================================

truncate table assistant_scripts restart identity cascade;
truncate table touch_resources   restart identity cascade;
truncate table safety_points     restart identity cascade;
truncate table audio_guides      restart identity cascade;
-- stations al final por las FK; barrier_reports referencia stations,
-- por eso se limpian sus dependencias de contenido y luego stations.
delete from stations;

-- ---------------------------------------------------------------------
-- stations
-- Orden de inserción inverso para respetar la FK next_station_id.
-- ---------------------------------------------------------------------
insert into stations
    (id, code, name, type, order_index, short_description, long_description, audio_url, next_station_id)
values
    ('EST-003', '003', 'Seguridad, reporte y cierre', 'closure', 3,
     'Punto final del recorrido. Repasamos la seguridad, puedes reportar una barrera y cerramos la visita.',
     'Estás en la estación de cierre. Aquí encontrarás un resumen de las recomendaciones de seguridad del recorrido y un panel para dejar un reporte anónimo si algo dificultó tu experiencia. El recorrido termina en este punto; un guía humano permanece cerca para acompañarte a la salida.',
     '/audio/est-003.mp3', null),

    ('EST-002', '002', 'Patrimonio sensorial', 'sensory', 2,
     'Estación central del recorrido, pensada para explorar el patrimonio con el tacto y el oído.',
     'Estás en la estación de patrimonio sensorial. Es el corazón del recorrido: una réplica táctil a escala permite reconocer con las manos las formas principales del patrimonio, mientras la audio guía describe texturas, materiales y sonidos del entorno. Avanza con calma; la mesa de exploración tiene bordes redondeados y referencias en braille.',
     '/audio/est-002.mp3', 'EST-003'),

    ('EST-001', '001', 'Bienvenida y orientación', 'orientation', 1,
     'Punto de inicio. Te damos la bienvenida y explicamos cómo funciona el recorrido accesible.',
     'Estás en la estación de bienvenida y orientación. Aquí comienza el recorrido. Te explicamos la secuencia de estaciones, cómo usar la audio guía y el asistente por botones, y dónde encontrar apoyo del guía humano. A tu derecha hay un mapa táctil de orientación con la ruta completa.',
     '/audio/est-001.mp3', 'EST-002');

-- ---------------------------------------------------------------------
-- audio_guides (una por estación, con transcripción)
-- ---------------------------------------------------------------------
insert into audio_guides
    (id, station_id, title, audio_url, transcript, duration_seconds)
values
    ('AUD-001', 'EST-001', 'Bienvenida al recorrido accesible', '/audio/est-001.mp3',
     'Bienvenida y bienvenido. Este es un recorrido de turismo inclusivo pensado para ti. Consta de tres estaciones. En cada una encontrarás una audio guía como esta, recomendaciones de seguridad y, cuando sea posible, un recurso táctil para explorar con las manos. Puedes avanzar a tu ritmo. A tu derecha, sobre una mesa baja, hay un mapa táctil que representa la ruta completa con tres puntos en relieve. Cuando estés listo, dirígete a la siguiente estación: Patrimonio sensorial.',
     52),

    ('AUD-002', 'EST-002', 'Patrimonio sensorial: explóralo con las manos', '/audio/est-002.mp3',
     'Estás frente a la mesa de exploración sensorial. En el centro hay una réplica táctil a escala del patrimonio principal. Puedes tocarla con ambas manos: notarás superficies lisas en los muros y relieves rugosos en las zonas decoradas. En la esquina superior derecha de la mesa hay una etiqueta en braille con el nombre de la pieza. La réplica está hecha de resina resistente, así que puedes apoyar las manos con confianza. Tómate tu tiempo para reconocer las formas antes de continuar.',
     61),

    ('AUD-003', 'EST-003', 'Cierre, seguridad y reporte', '/audio/est-003.mp3',
     'Has llegado a la última estación. Gracias por acompañarnos en este recorrido. Antes de salir, recuerda las recomendaciones de seguridad: mantente sobre el piso podotáctil y pide apoyo al guía humano si lo necesitas. Si durante la visita algo dificultó tu experiencia, puedes dejar un reporte anónimo desde el asistente: no se solicita ningún dato personal. La salida está señalizada al frente. Que tengas un buen día.',
     47);

-- ---------------------------------------------------------------------
-- safety_points (seguridad contextual por estación)
-- severity: info | low | medium | high
-- ---------------------------------------------------------------------
insert into safety_points
    (id, station_id, type, title, description, severity, order_index)
values
    -- EST-001
    ('SAF-001-1', 'EST-001', 'orientation', 'Punto de encuentro seguro',
     'El inicio del recorrido es una zona amplia y sin obstáculos. El guía humano permanece a la entrada para orientarte.',
     'info', 1),
    ('SAF-001-2', 'EST-001', 'floor', 'Sigue la guía podotáctil',
     'Una franja podotáctil en el piso conecta esta estación con la siguiente. Síguela con el bastón para avanzar con seguridad.',
     'low', 2),

    -- EST-002
    ('SAF-002-1', 'EST-002', 'obstacle', 'Mesa de exploración con bordes redondeados',
     'La mesa táctil tiene bordes redondeados a la altura de la cintura. Acércate de frente y localiza el borde antes de explorar.',
     'medium', 1),
    ('SAF-002-2', 'EST-002', 'crowd', 'Espacio compartido',
     'Esta estación puede tener varias personas a la vez. Si necesitas más espacio para explorar la réplica, pídelo al guía.',
     'low', 2),

    -- EST-003
    ('SAF-003-1', 'EST-003', 'exit', 'Salida señalizada al frente',
     'La salida se encuentra de frente a la estación de cierre, sobre la franja podotáctil. El guía puede acompañarte si lo deseas.',
     'info', 1),
    ('SAF-003-2', 'EST-003', 'assistance', 'Apoyo disponible en todo momento',
     'Si en cualquier punto necesitas ayuda, el guía humano está cerca. El asistente nunca reemplaza ese apoyo presencial.',
     'info', 2);

-- ---------------------------------------------------------------------
-- touch_resources (recurso táctil por estación)
-- EST-002 es el recurso táctil MÁS COMPLETO (con restricción y material).
-- ---------------------------------------------------------------------
insert into touch_resources
    (id, station_id, name, type, touch_allowed, instruction, restriction, material)
values
    ('TOU-001', 'EST-001', 'Mapa táctil de orientación', 'tactile_map', true,
     'Explora el mapa con ambas manos de izquierda a derecha. Los tres puntos en relieve representan las estaciones del recorrido en orden.',
     null, 'PLA impreso en 3D'),

    ('TOU-002', 'EST-002', 'Réplica táctil del patrimonio', 'scale_replica', true,
     'Toca la réplica con las manos abiertas. Recorre primero la base y luego sube hacia las zonas decoradas para distinguir lisos y relieves. Hay una etiqueta en braille en la esquina superior derecha.',
     'No te apoyes con todo el peso ni uses objetos punzantes sobre la pieza.',
     'Resina resistente con acabado mate'),

    ('TOU-003', 'EST-003', 'Panel braille de cierre', 'braille_panel', true,
     'Lee el panel en braille de izquierda a derecha: resume la recomendación de seguridad y la dirección de la salida.',
     null, 'Acrílico con braille en relieve');

-- ---------------------------------------------------------------------
-- assistant_scripts (respuestas validadas; intents controlados)
-- intents: where_am_i | short_version | touch_allowed | touch_restricted
--          | safety | next_station | need_help
-- ---------------------------------------------------------------------
insert into assistant_scripts
    (id, station_id, intent, response_text, source, can_speak)
values
    -- EST-001
    ('ASC-001-where', 'EST-001', 'where_am_i',
     'Estás en la estación 1: Bienvenida y orientación. Es el punto de inicio del recorrido accesible.',
     'station_context', true),
    ('ASC-001-short', 'EST-001', 'short_version',
     'Inicio del recorrido. Aquí te damos la bienvenida y explicamos cómo funcionan las estaciones.',
     'station_context', true),
    ('ASC-001-touchok', 'EST-001', 'touch_allowed',
     'Sí puedes tocar: hay un mapa táctil de orientación. Explóralo con ambas manos de izquierda a derecha.',
     'station_context', true),
    ('ASC-001-safety', 'EST-001', 'safety',
     'Zona de inicio amplia y sin obstáculos. Sigue la franja podotáctil para llegar a la siguiente estación.',
     'station_context', true),
    ('ASC-001-next', 'EST-001', 'next_station',
     'La siguiente estación es la 2: Patrimonio sensorial. Sigue la guía podotáctil de frente.',
     'station_context', true),
    ('ASC-001-help', 'EST-001', 'need_help',
     'Estoy aquí para orientarte con información de la estación. Para ayuda presencial, el guía humano está en la entrada.',
     'station_context', true),

    -- EST-002
    ('ASC-002-where', 'EST-002', 'where_am_i',
     'Estás en la estación 2: Patrimonio sensorial. Es la estación central, para explorar con el tacto y el oído.',
     'station_context', true),
    ('ASC-002-short', 'EST-002', 'short_version',
     'Estación central. Una réplica táctil a escala permite reconocer el patrimonio con las manos.',
     'station_context', true),
    ('ASC-002-touchok', 'EST-002', 'touch_allowed',
     'Sí puedes tocar la réplica con las manos abiertas. Recorre primero la base y luego las zonas decoradas. Hay braille en la esquina superior derecha.',
     'station_context', true),
    ('ASC-002-touchno', 'EST-002', 'touch_restricted',
     'Puedes tocar la réplica, pero no te apoyes con todo el peso ni uses objetos punzantes sobre la pieza.',
     'station_context', true),
    ('ASC-002-safety', 'EST-002', 'safety',
     'La mesa táctil tiene bordes redondeados a la altura de la cintura. Acércate de frente y localiza el borde antes de explorar.',
     'station_context', true),
    ('ASC-002-next', 'EST-002', 'next_station',
     'La siguiente estación es la 3: Seguridad, reporte y cierre. Sigue la guía podotáctil de frente.',
     'station_context', true),
    ('ASC-002-help', 'EST-002', 'need_help',
     'Puedo describirte la réplica y las texturas. Para apoyo presencial, pide ayuda al guía humano de la sala.',
     'station_context', true),

    -- EST-003
    ('ASC-003-where', 'EST-003', 'where_am_i',
     'Estás en la estación 3: Seguridad, reporte y cierre. Es el punto final del recorrido.',
     'station_context', true),
    ('ASC-003-short', 'EST-003', 'short_version',
     'Estación de cierre. Repaso de seguridad y opción de dejar un reporte anónimo.',
     'station_context', true),
    ('ASC-003-touchok', 'EST-003', 'touch_allowed',
     'Sí puedes tocar el panel braille de cierre: léelo de izquierda a derecha para conocer la salida.',
     'station_context', true),
    ('ASC-003-safety', 'EST-003', 'safety',
     'La salida está de frente, sobre la franja podotáctil. Si necesitas, el guía humano puede acompañarte.',
     'station_context', true),
    ('ASC-003-next', 'EST-003', 'next_station',
     'Esta es la última estación del recorrido. No hay una estación siguiente; la salida está señalizada al frente.',
     'station_context', true),
    ('ASC-003-help', 'EST-003', 'need_help',
     'Si algo dificultó tu visita, puedes dejar un reporte anónimo desde aquí. Para apoyo presencial, el guía humano está cerca.',
     'station_context', true);

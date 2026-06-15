"""Datos mock locales (RESPALDO / fallback).

Se usan solo cuando USE_DATABASE=false. Reflejan los mismos seeds que
`docs/sql/002_seed_demo_data.sql` para que el modo mock sea un espejo
fiel de Supabase durante desarrollo o emergencia.

Forma de contrato: las claves usan los nombres del contrato público
(p.ej. `order`, no `order_index`).
"""

from __future__ import annotations

from typing import Dict, List

STATIONS: List[Dict] = [
    {
        "id": "EST-001",
        "code": "001",
        "name": "Bienvenida y orientación",
        "type": "orientation",
        "order": 1,
        "short_description": "Punto de inicio. Te damos la bienvenida y explicamos cómo funciona el recorrido accesible.",
        "long_description": "Estás en la estación de bienvenida y orientación. Aquí comienza el recorrido. Te explicamos la secuencia de estaciones, cómo usar la audio guía y el asistente por botones, y dónde encontrar apoyo del guía humano. A tu derecha hay un mapa táctil de orientación con la ruta completa.",
        "audio_url": "/audio/est-001.mp3",
        "next_station_id": "EST-002",
    },
    {
        "id": "EST-002",
        "code": "002",
        "name": "Patrimonio sensorial",
        "type": "sensory",
        "order": 2,
        "short_description": "Estación central del recorrido, pensada para explorar el patrimonio con el tacto y el oído.",
        "long_description": "Estás en la estación de patrimonio sensorial. Es el corazón del recorrido: una réplica táctil a escala permite reconocer con las manos las formas principales del patrimonio, mientras la audio guía describe texturas, materiales y sonidos del entorno. Avanza con calma; la mesa de exploración tiene bordes redondeados y referencias en braille.",
        "audio_url": "/audio/est-002.mp3",
        "next_station_id": "EST-003",
    },
    {
        "id": "EST-003",
        "code": "003",
        "name": "Seguridad, reporte y cierre",
        "type": "closure",
        "order": 3,
        "short_description": "Punto final del recorrido. Repasamos la seguridad, puedes reportar una barrera y cerramos la visita.",
        "long_description": "Estás en la estación de cierre. Aquí encontrarás un resumen de las recomendaciones de seguridad del recorrido y un panel para dejar un reporte anónimo si algo dificultó tu experiencia. El recorrido termina en este punto; un guía humano permanece cerca para acompañarte a la salida.",
        "audio_url": "/audio/est-003.mp3",
        "next_station_id": None,
    },
]

AUDIO_GUIDES: List[Dict] = [
    {
        "id": "AUD-001",
        "station_id": "EST-001",
        "title": "Bienvenida al recorrido accesible",
        "audio_url": "/audio/est-001.mp3",
        "transcript": "Bienvenida y bienvenido. Este es un recorrido de turismo inclusivo pensado para ti. Consta de tres estaciones. En cada una encontrarás una audio guía como esta, recomendaciones de seguridad y, cuando sea posible, un recurso táctil para explorar con las manos. Puedes avanzar a tu ritmo. A tu derecha, sobre una mesa baja, hay un mapa táctil que representa la ruta completa con tres puntos en relieve. Cuando estés listo, dirígete a la siguiente estación: Patrimonio sensorial.",
        "duration_seconds": 52,
    },
    {
        "id": "AUD-002",
        "station_id": "EST-002",
        "title": "Patrimonio sensorial: explóralo con las manos",
        "audio_url": "/audio/est-002.mp3",
        "transcript": "Estás frente a la mesa de exploración sensorial. En el centro hay una réplica táctil a escala del patrimonio principal. Puedes tocarla con ambas manos: notarás superficies lisas en los muros y relieves rugosos en las zonas decoradas. En la esquina superior derecha de la mesa hay una etiqueta en braille con el nombre de la pieza. La réplica está hecha de resina resistente, así que puedes apoyar las manos con confianza. Tómate tu tiempo para reconocer las formas antes de continuar.",
        "duration_seconds": 61,
    },
    {
        "id": "AUD-003",
        "station_id": "EST-003",
        "title": "Cierre, seguridad y reporte",
        "audio_url": "/audio/est-003.mp3",
        "transcript": "Has llegado a la última estación. Gracias por acompañarnos en este recorrido. Antes de salir, recuerda las recomendaciones de seguridad: mantente sobre el piso podotáctil y pide apoyo al guía humano si lo necesitas. Si durante la visita algo dificultó tu experiencia, puedes dejar un reporte anónimo desde el asistente: no se solicita ningún dato personal. La salida está señalizada al frente. Que tengas un buen día.",
        "duration_seconds": 47,
    },
]

SAFETY_POINTS: List[Dict] = [
    {"id": "SAF-001-1", "station_id": "EST-001", "type": "orientation", "title": "Punto de encuentro seguro", "description": "El inicio del recorrido es una zona amplia y sin obstáculos. El guía humano permanece a la entrada para orientarte.", "severity": "info", "order": 1},
    {"id": "SAF-001-2", "station_id": "EST-001", "type": "floor", "title": "Sigue la guía podotáctil", "description": "Una franja podotáctil en el piso conecta esta estación con la siguiente. Síguela con el bastón para avanzar con seguridad.", "severity": "low", "order": 2},
    {"id": "SAF-002-1", "station_id": "EST-002", "type": "obstacle", "title": "Mesa de exploración con bordes redondeados", "description": "La mesa táctil tiene bordes redondeados a la altura de la cintura. Acércate de frente y localiza el borde antes de explorar.", "severity": "medium", "order": 1},
    {"id": "SAF-002-2", "station_id": "EST-002", "type": "crowd", "title": "Espacio compartido", "description": "Esta estación puede tener varias personas a la vez. Si necesitas más espacio para explorar la réplica, pídelo al guía.", "severity": "low", "order": 2},
    {"id": "SAF-003-1", "station_id": "EST-003", "type": "exit", "title": "Salida señalizada al frente", "description": "La salida se encuentra de frente a la estación de cierre, sobre la franja podotáctil. El guía puede acompañarte si lo deseas.", "severity": "info", "order": 1},
    {"id": "SAF-003-2", "station_id": "EST-003", "type": "assistance", "title": "Apoyo disponible en todo momento", "description": "Si en cualquier punto necesitas ayuda, el guía humano está cerca. El asistente nunca reemplaza ese apoyo presencial.", "severity": "info", "order": 2},
]

TOUCH_RESOURCES: List[Dict] = [
    {
        "id": "TOU-001", "station_id": "EST-001", "name": "Mapa táctil de orientación", "type": "tactile_map",
        "touch_allowed": True,
        "instruction": "Explora el mapa con ambas manos de izquierda a derecha. Los tres puntos en relieve representan las estaciones del recorrido en orden.",
        "restriction": None, "material": "PLA impreso en 3D",
    },
    {
        "id": "TOU-002", "station_id": "EST-002", "name": "Réplica táctil del patrimonio", "type": "scale_replica",
        "touch_allowed": True,
        "instruction": "Toca la réplica con las manos abiertas. Recorre primero la base y luego sube hacia las zonas decoradas para distinguir lisos y relieves. Hay una etiqueta en braille en la esquina superior derecha.",
        "restriction": "No te apoyes con todo el peso ni uses objetos punzantes sobre la pieza.",
        "material": "Resina resistente con acabado mate",
    },
    {
        "id": "TOU-003", "station_id": "EST-003", "name": "Panel braille de cierre", "type": "braille_panel",
        "touch_allowed": True,
        "instruction": "Lee el panel en braille de izquierda a derecha: resume la recomendación de seguridad y la dirección de la salida.",
        "restriction": None, "material": "Acrílico con braille en relieve",
    },
]

ASSISTANT_SCRIPTS: List[Dict] = [
    {"id": "ASC-001-where", "station_id": "EST-001", "intent": "where_am_i", "response_text": "Estás en la estación 1: Bienvenida y orientación. Es el punto de inicio del recorrido accesible.", "source": "station_context", "can_speak": True},
    {"id": "ASC-001-short", "station_id": "EST-001", "intent": "short_version", "response_text": "Inicio del recorrido. Aquí te damos la bienvenida y explicamos cómo funcionan las estaciones.", "source": "station_context", "can_speak": True},
    {"id": "ASC-001-touchok", "station_id": "EST-001", "intent": "touch_allowed", "response_text": "Sí puedes tocar: hay un mapa táctil de orientación. Explóralo con ambas manos de izquierda a derecha.", "source": "station_context", "can_speak": True},
    {"id": "ASC-001-safety", "station_id": "EST-001", "intent": "safety", "response_text": "Zona de inicio amplia y sin obstáculos. Sigue la franja podotáctil para llegar a la siguiente estación.", "source": "station_context", "can_speak": True},
    {"id": "ASC-001-next", "station_id": "EST-001", "intent": "next_station", "response_text": "La siguiente estación es la 2: Patrimonio sensorial. Sigue la guía podotáctil de frente.", "source": "station_context", "can_speak": True},
    {"id": "ASC-001-help", "station_id": "EST-001", "intent": "need_help", "response_text": "Estoy aquí para orientarte con información de la estación. Para ayuda presencial, el guía humano está en la entrada.", "source": "station_context", "can_speak": True},

    {"id": "ASC-002-where", "station_id": "EST-002", "intent": "where_am_i", "response_text": "Estás en la estación 2: Patrimonio sensorial. Es la estación central, para explorar con el tacto y el oído.", "source": "station_context", "can_speak": True},
    {"id": "ASC-002-short", "station_id": "EST-002", "intent": "short_version", "response_text": "Estación central. Una réplica táctil a escala permite reconocer el patrimonio con las manos.", "source": "station_context", "can_speak": True},
    {"id": "ASC-002-touchok", "station_id": "EST-002", "intent": "touch_allowed", "response_text": "Sí puedes tocar la réplica con las manos abiertas. Recorre primero la base y luego las zonas decoradas. Hay braille en la esquina superior derecha.", "source": "station_context", "can_speak": True},
    {"id": "ASC-002-touchno", "station_id": "EST-002", "intent": "touch_restricted", "response_text": "Puedes tocar la réplica, pero no te apoyes con todo el peso ni uses objetos punzantes sobre la pieza.", "source": "station_context", "can_speak": True},
    {"id": "ASC-002-safety", "station_id": "EST-002", "intent": "safety", "response_text": "La mesa táctil tiene bordes redondeados a la altura de la cintura. Acércate de frente y localiza el borde antes de explorar.", "source": "station_context", "can_speak": True},
    {"id": "ASC-002-next", "station_id": "EST-002", "intent": "next_station", "response_text": "La siguiente estación es la 3: Seguridad, reporte y cierre. Sigue la guía podotáctil de frente.", "source": "station_context", "can_speak": True},
    {"id": "ASC-002-help", "station_id": "EST-002", "intent": "need_help", "response_text": "Puedo describirte la réplica y las texturas. Para apoyo presencial, pide ayuda al guía humano de la sala.", "source": "station_context", "can_speak": True},

    {"id": "ASC-003-where", "station_id": "EST-003", "intent": "where_am_i", "response_text": "Estás en la estación 3: Seguridad, reporte y cierre. Es el punto final del recorrido.", "source": "station_context", "can_speak": True},
    {"id": "ASC-003-short", "station_id": "EST-003", "intent": "short_version", "response_text": "Estación de cierre. Repaso de seguridad y opción de dejar un reporte anónimo.", "source": "station_context", "can_speak": True},
    {"id": "ASC-003-touchok", "station_id": "EST-003", "intent": "touch_allowed", "response_text": "Sí puedes tocar el panel braille de cierre: léelo de izquierda a derecha para conocer la salida.", "source": "station_context", "can_speak": True},
    {"id": "ASC-003-safety", "station_id": "EST-003", "intent": "safety", "response_text": "La salida está de frente, sobre la franja podotáctil. Si necesitas, el guía humano puede acompañarte.", "source": "station_context", "can_speak": True},
    {"id": "ASC-003-next", "station_id": "EST-003", "intent": "next_station", "response_text": "Esta es la última estación del recorrido. No hay una estación siguiente; la salida está señalizada al frente.", "source": "station_context", "can_speak": True},
    {"id": "ASC-003-help", "station_id": "EST-003", "intent": "need_help", "response_text": "Si algo dificultó tu visita, puedes dejar un reporte anónimo desde aquí. Para apoyo presencial, el guía humano está cerca.", "source": "station_context", "can_speak": True},
]

# Almacén en memoria para reportes en modo mock (se reinicia con el proceso).
MOCK_REPORTS: List[Dict] = []

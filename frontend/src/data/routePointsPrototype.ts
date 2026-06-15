import type { RoutePoint } from '../types/routePoint'
import type { Station, StationContext } from '../types/station'

export const routePointsPrototype: RoutePoint[] = [
  {
    id: 'point-001',
    code: '001',
    stationId: 'EST-001',
    order: 1,
    name: 'Estación 1 - Bienvenida y orientación',
    shortName: 'Estación 1',
    kind: 'station',
    typeLabel: 'Estación estratégica',
    status: 'Disponible',
    description:
      'Inicio del recorrido. Recibe orientación general, reconoce el punto actual y prepara tu forma preferida de guía.',
    shortInstruction:
      'Estás en la Estación 1. Desde aquí inicia la ruta accesible.',
    stepInstruction:
      'Siguiente punto: Estación 2 - Patrimonio sensorial. Avanza por el sendero principal. Pide apoyo si necesitas confirmar la dirección.',
    isCurrent: true,
    position: { x: 18, y: 26 },
  },
  {
    id: 'point-002',
    code: '002',
    stationId: 'EST-002',
    order: 2,
    name: 'Estación 2 - Patrimonio sensorial',
    shortName: 'Estación 2',
    kind: 'station',
    typeLabel: 'Estación estratégica',
    status: 'Disponible',
    description:
      'Punto principal de interpretación. Incluye guía escrita, recurso táctil autorizado y orientación de seguridad.',
    shortInstruction:
      'Estás en la Estación 2. Puedes explorar el recurso táctil autorizado y continuar con la guía escrita.',
    stepInstruction:
      'Siguiente punto: Estación 3 - Seguridad, reporte y cierre. Continúa por el sendero principal y mantén la referencia del borde guía.',
    position: { x: 48, y: 38 },
  },
  {
    id: 'point-rest',
    order: 3,
    name: 'Zona de descanso',
    shortName: 'Descanso',
    kind: 'rest',
    typeLabel: 'Apoyo de ruta',
    status: 'Requiere apoyo',
    description:
      'Espacio para pausar el recorrido. Se recomienda confirmar disponibilidad con el guía o acompañante.',
    shortInstruction:
      'Zona de descanso disponible con apoyo recomendado. Puedes pausar aquí antes de continuar.',
    stepInstruction:
      'Permanece en el sendero principal y solicita apoyo si necesitas ubicar el asiento o retomar la ruta.',
    position: { x: 68, y: 30 },
  },
  {
    id: 'point-support',
    order: 4,
    name: 'Punto de apoyo',
    shortName: 'Apoyo',
    kind: 'support',
    typeLabel: 'Asistencia',
    status: 'Zona de cuidado',
    description:
      'Referencia para pedir ayuda o confirmar la dirección antes de avanzar hacia el cierre del recorrido.',
    shortInstruction:
      'Punto de apoyo. Pide orientación al guía si necesitas confirmar el siguiente tramo.',
    stepInstruction:
      'Este punto ayuda a recuperar la orientación. Solicita apoyo humano si el entorno no es claro.',
    position: { x: 58, y: 62 },
  },
  {
    id: 'point-003',
    code: '003',
    stationId: 'EST-003',
    order: 5,
    name: 'Estación 3 - Seguridad, reporte y cierre',
    shortName: 'Estación 3',
    kind: 'station',
    typeLabel: 'Estación estratégica',
    status: 'Disponible',
    description:
      'Cierre de la ruta accesible. Revisa seguridad, reporta barreras si aparecieron y prepara la salida.',
    shortInstruction:
      'Estás en la Estación 3. Has llegado al cierre de la ruta accesible.',
    stepInstruction:
      'Siguiente punto: Salida recomendada. Pide apoyo si necesitas confirmar el camino de salida.',
    position: { x: 34, y: 72 },
  },
  {
    id: 'point-exit',
    order: 6,
    name: 'Salida recomendada',
    shortName: 'Salida',
    kind: 'exit',
    typeLabel: 'Cierre de recorrido',
    status: 'Disponible',
    description:
      'Salida sugerida para finalizar el recorrido con apoyo si lo necesitas.',
    shortInstruction:
      'Salida recomendada. Puedes pedir apoyo para retirarte o volver al inicio.',
    stepInstruction:
      'Has llegado al final de la ruta. Pide apoyo para salir o continuar con el guía.',
    position: { x: 78, y: 80 },
  },
]

const prototypeStations: Station[] = [
  {
    station_id: 'EST-001',
    code: '001',
    name: 'Bienvenida y orientación',
    type: 'Estación estratégica',
    order: 1,
    objective:
      'Confirmar dónde estás, elegir el modo de orientación y preparar el recorrido accesible.',
    description_short:
      'Inicio de ruta con orientación accesible y apoyo para elegir audio, texto o pasos.',
    description_long:
      'Estás en el punto inicial de RUTAIDEMO. Puedes continuar con audio, guía escrita o instrucciones paso a paso. Pide apoyo si lo necesitas.',
    next_station_code: '002',
    previous_station_code: null,
  },
  {
    station_id: 'EST-002',
    code: '002',
    name: 'Patrimonio sensorial',
    type: 'Estación estratégica',
    order: 2,
    objective:
      'Explorar contenido cultural mediante guía escrita, transcripción y recurso táctil autorizado.',
    description_short:
      'Punto de interpretación con recurso táctil y orientación contextual.',
    description_long:
      'Estás en la estación de patrimonio sensorial. Puedes explorar el recurso táctil autorizado y seguir la guía escrita para comprender el contexto de la ruta.',
    next_station_code: '003',
    previous_station_code: '001',
  },
  {
    station_id: 'EST-003',
    code: '003',
    name: 'Seguridad, reporte y cierre',
    type: 'Estación estratégica',
    order: 3,
    objective:
      'Cerrar el recorrido, revisar el estado de seguridad y reportar barreras de forma anónima si aparecieron.',
    description_short:
      'Cierre de la ruta con salida recomendada y reporte anónimo de barreras.',
    description_long:
      'Estás en la estación final. Has llegado al final de la ruta accesible. Puedes pedir apoyo para salir o continuar con el guía.',
    next_station_code: null,
    previous_station_code: '002',
  },
]

export const prototypeStationContexts: StationContext[] = [
  {
    station: prototypeStations[0],
    objective: prototypeStations[0].objective,
    written_guide:
      'Estás en la Estación 1. Este punto confirma el inicio de la ruta accesible. Puedes elegir audio, texto, versión corta o instrucciones paso a paso. El siguiente punto es Estación 2 - Patrimonio sensorial. Pide apoyo si lo necesitas.',
    audio: {
      audio_url: null,
      short_version:
        'Inicio de ruta. Elige cómo recibir la orientación y avanza hacia Estación 2.',
      transcript:
        'Estás en la Estación 1 de la ruta accesible. Desde aquí puedes iniciar el recorrido con mapa accesible, lista de puntos, guía escrita, audio cuando esté disponible y apoyo humano si lo necesitas.',
    },
    touch: {
      name: 'Mapa táctil de orientación',
      type: 'Relieve orientativo',
      touch_allowed: true,
      instruction:
        'Puedes explorar el relieve con ambas manos para ubicar inicio, estaciones y salida recomendada.',
      restriction: 'No retires el recurso de su base.',
      material: 'Acrílico de alto contraste con relieve táctil.',
    },
    safety: {
      alerts: [
        {
          id: 'safe-001-a',
          label: 'Inicio acompañado',
          description:
            'Confirma con el guía si deseas iniciar con audio, texto o instrucciones paso a paso.',
          level: 'info',
        },
      ],
      care_zone: 'Ingreso del recorrido',
      support_recommended: 'Apoyo recomendado para validar la dirección inicial.',
      next_safe_point: 'Estación 2 - Patrimonio sensorial',
    },
    next_station: prototypeStations[1],
    previous_station: null,
  },
  {
    station: prototypeStations[1],
    objective: prototypeStations[1].objective,
    written_guide:
      'Estás en la Estación 2. Puedes continuar con la guía escrita y explorar el recurso táctil autorizado. No toques la pieza original. El siguiente punto es Estación 3 - Seguridad, reporte y cierre. Pide apoyo si necesitas confirmar el tramo.',
    audio: {
      audio_url: null,
      short_version:
        'Explora solo el recurso táctil autorizado. La pieza original no debe tocarse.',
      transcript:
        'Estás en la Estación 2 de RUTAIDEMO. Este punto presenta patrimonio sensorial mediante texto, transcripción y recurso táctil autorizado. Puedes continuar hacia la Estación 3 cuando termines.',
    },
    touch: {
      name: 'Réplica táctil autorizada',
      type: 'Recurso táctil de interpretación',
      touch_allowed: true,
      instruction:
        'Puedes explorar la réplica táctil con movimientos lentos y pedir apoyo si necesitas ubicar sus bordes.',
      restriction: 'No toques la pieza original.',
      material: 'Resina texturizada y placa con alto contraste.',
    },
    safety: {
      alerts: [
        {
          id: 'safe-002-a',
          label: 'Borde guía',
          description:
            'Mantén la referencia del borde guía al continuar hacia el siguiente punto.',
          level: 'care',
        },
      ],
      care_zone: 'Tramo entre Estación 2 y Estación 3',
      support_recommended:
        'Apoyo recomendado si hay ruido ambiental o alta circulación.',
      next_safe_point: 'Estación 3 - Seguridad, reporte y cierre',
    },
    next_station: prototypeStations[2],
    previous_station: prototypeStations[0],
  },
  {
    station: prototypeStations[2],
    objective: prototypeStations[2].objective,
    written_guide:
      'Estás en la Estación 3. Has llegado al final de la ruta accesible. Puedes pedir apoyo para salir o continuar con el guía. Si encontraste una barrera, puedes reportarla de forma anónima.',
    audio: {
      audio_url: null,
      short_version:
        'Final de la ruta accesible. Puedes pedir apoyo para salir o reportar una barrera.',
      transcript:
        'Has llegado al cierre del recorrido. Revisa si necesitas apoyo para la salida. Si hubo una barrera de accesibilidad, puedes enviar un reporte anónimo para mejorar la ruta.',
    },
    touch: null,
    safety: {
      alerts: [],
      care_zone: 'Salida recomendada',
      support_recommended: 'Pide apoyo si necesitas confirmar el camino de salida.',
      next_safe_point: 'Salida recomendada',
    },
    next_station: null,
    previous_station: prototypeStations[1],
  },
]

export function getRoutePointByCode(code: string): RoutePoint | undefined {
  return routePointsPrototype.find((point) => point.code === code)
}

export function getRoutePointByStationId(
  stationId: string,
): RoutePoint | undefined {
  return routePointsPrototype.find((point) => point.stationId === stationId)
}

export function getPrototypeStationContext(
  code: string,
): StationContext | undefined {
  return prototypeStationContexts.find((context) => context.station.code === code)
}

export function getNextRoutePoint(point: RoutePoint): RoutePoint | undefined {
  return routePointsPrototype.find((candidate) => candidate.order > point.order)
}

export function getPreviousRoutePoint(
  point: RoutePoint,
): RoutePoint | undefined {
  return [...routePointsPrototype]
    .reverse()
    .find((candidate) => candidate.order < point.order)
}

export type RoutePointKind = 'station' | 'rest' | 'support' | 'exit'

export type RoutePointStatus =
  | 'Disponible'
  | 'Requiere apoyo'
  | 'Zona de cuidado'
  | 'Completado'

export interface RoutePoint {
  id: string
  code?: string
  stationId?: string
  order: number
  name: string
  shortName: string
  kind: RoutePointKind
  typeLabel: string
  status: RoutePointStatus
  description: string
  shortInstruction: string
  stepInstruction: string
  isCurrent?: boolean
  position: {
    x: number
    y: number
  }
}

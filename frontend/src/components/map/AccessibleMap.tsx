import type { CSSProperties } from 'react'
import {
  CircleDot,
  DoorOpen,
  HandHelping,
  MapPin,
  Route,
  ShieldAlert,
} from 'lucide-react'
import type { RoutePoint, RoutePointKind } from '../../types/routePoint'
import { Badge } from '../ui/Badge'
import { RoutePointBottomSheet } from './RoutePointBottomSheet'

function PointIcon({ kind }: { kind: RoutePointKind }) {
  if (kind === 'rest') {
    return <CircleDot aria-hidden="true" size={18} />
  }

  if (kind === 'support') {
    return <HandHelping aria-hidden="true" size={18} />
  }

  if (kind === 'exit') {
    return <DoorOpen aria-hidden="true" size={18} />
  }

  return <MapPin aria-hidden="true" size={18} />
}

interface AccessibleMapProps {
  points: RoutePoint[]
  selectedPoint: RoutePoint
  onSelectPoint: (point: RoutePoint) => void
}

export function AccessibleMap({
  points,
  selectedPoint,
  onSelectPoint,
}: AccessibleMapProps) {
  return (
    <div className="map-experience">
      <div
        className="map-canvas"
        role="group"
        aria-label="Mapa visual simulado con puntos seleccionables de la ruta accesible"
      >
        <div className="route-line" aria-hidden="true" />
        <div className="route-line route-line-secondary" aria-hidden="true" />

        {points.map((point) => {
          const style = {
            '--point-x': `${point.position.x}%`,
            '--point-y': `${point.position.y}%`,
          } as CSSProperties
          const isSelected = selectedPoint.id === point.id

          return (
            <button
              key={point.id}
              type="button"
              className={`map-point map-point-${point.kind} ${
                isSelected ? 'selected' : ''
              } ${point.isCurrent ? 'current' : ''}`}
              style={style}
              aria-pressed={isSelected}
              aria-label={`${point.name}. ${point.typeLabel}. Estado: ${point.status}. ${point.description}`}
              onClick={() => onSelectPoint(point)}
            >
              <span className="map-point-icon">
                <PointIcon kind={point.kind} />
              </span>
              <span className="map-point-label">{point.shortName}</span>
              <span className="map-point-status">{point.status}</span>
              {point.isCurrent ? (
                <span className="map-point-current">Punto actual</span>
              ) : null}
            </button>
          )
        })}

        <div className="map-legend" aria-label="Leyenda del mapa">
          <Badge tone="available">Disponible</Badge>
          <Badge tone="support">Requiere apoyo</Badge>
          <Badge tone="care">Zona de cuidado</Badge>
          <span className="legend-current">
            <ShieldAlert aria-hidden="true" size={16} />
            Punto actual con borde grueso
          </span>
        </div>

        <div className="future-note">
          <Route aria-hidden="true" size={18} />
          Próxima mejora: mapa accesible con puntos estratégicos.
        </div>
      </div>

      <RoutePointBottomSheet
        point={selectedPoint}
        onSelect={onSelectPoint}
      />
    </div>
  )
}

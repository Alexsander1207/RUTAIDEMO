import type { RoutePoint } from '../../types/routePoint'
import { RoutePointCard } from './RoutePointCard'

interface AccessiblePointListProps {
  points: RoutePoint[]
  selectedPointId: string
  onSelectPoint: (point: RoutePoint) => void
}

export function AccessiblePointList({
  points,
  selectedPointId,
  onSelectPoint,
}: AccessiblePointListProps) {
  return (
    <section className="accessible-list" aria-labelledby="point-list-title">
      <div className="section-heading">
        <p className="eyebrow">Alternativa accesible</p>
        <h2 id="point-list-title">Lista accesible de puntos</h2>
        <p>
          Puedes completar el recorrido desde esta lista usando teclado, lector
          de pantalla, guía escrita o lectura por voz.
        </p>
      </div>

      <ul className="point-list">
        {points.map((point) => (
          <li
            key={point.id}
            className={selectedPointId === point.id ? 'selected-list-item' : ''}
          >
            <button
              type="button"
              className="select-point-button"
              aria-pressed={selectedPointId === point.id}
              onClick={() => onSelectPoint(point)}
            >
              Estoy en este punto
            </button>
            <RoutePointCard point={point} onSelect={onSelectPoint} />
          </li>
        ))}
      </ul>
    </section>
  )
}

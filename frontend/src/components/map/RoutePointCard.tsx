import { Ear, Footprints, LogIn } from 'lucide-react'
import { Link } from '../../app/router'
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis'
import type { RoutePoint } from '../../types/routePoint'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { StatusMessage } from '../ui/StatusMessage'

function getStatusTone(status: RoutePoint['status']) {
  if (status === 'Disponible') {
    return 'available'
  }

  if (status === 'Requiere apoyo') {
    return 'support'
  }

  if (status === 'Zona de cuidado') {
    return 'care'
  }

  return 'complete'
}

interface RoutePointCardProps {
  point: RoutePoint
  onSelect?: (point: RoutePoint) => void
}

export function RoutePointCard({ point, onSelect }: RoutePointCardProps) {
  const speech = useSpeechSynthesis()
  const enterLabel =
    point.kind === 'station'
      ? `Entrar a ${point.name}`
      : `Ver indicación de ${point.name}`

  const spokenText = `${point.name}. ${point.typeLabel}. Estado: ${point.status}. ${point.description}. ${point.stepInstruction}`

  return (
    <article className="route-point-card" aria-labelledby={`${point.id}-title`}>
      <div className="card-heading-row">
        <div>
          <p className="eyebrow">{point.typeLabel}</p>
          <h3 id={`${point.id}-title`}>{point.name}</h3>
        </div>
        <Badge tone={getStatusTone(point.status)}>{point.status}</Badge>
      </div>

      {point.isCurrent ? (
        <p className="current-marker">Punto actual</p>
      ) : null}

      <p>{point.description}</p>
      <p className="instruction-text">{point.stepInstruction}</p>

      <div className="button-grid">
        {point.kind === 'station' && point.code ? (
          <Link
            className="button button-primary button-large"
            to={`/e/${point.code}`}
            aria-label={enterLabel}
          >
            <LogIn aria-hidden="true" size={20} />
            Entrar
          </Link>
        ) : (
          <Button
            variant="primary"
            size="large"
            onClick={() => {
              onSelect?.(point)
              speech.speak(spokenText)
            }}
            aria-label={enterLabel}
          >
            <Footprints aria-hidden="true" size={20} />
            Ver indicación
          </Button>
        )}

        <Button
          variant="secondary"
          size="large"
          onClick={() => speech.speak(spokenText)}
          aria-label={`Escuchar indicación de ${point.name}`}
        >
          <Ear aria-hidden="true" size={20} />
          Escuchar indicación
        </Button>

        <Button
          variant="secondary"
          size="large"
          onClick={() => {
            onSelect?.(point)
            speech.speak(point.stepInstruction)
          }}
          aria-label={`Cómo llegar a ${point.name}`}
        >
          <Footprints aria-hidden="true" size={20} />
          Cómo llegar
        </Button>
      </div>

      {speech.isSpeaking ? (
        <Button variant="quiet" onClick={speech.stop}>
          Detener lectura
        </Button>
      ) : null}
      {speech.message ? (
        <StatusMessage variant="info">{speech.message}</StatusMessage>
      ) : null}
    </article>
  )
}

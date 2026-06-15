import { Ear, Footprints, MapPinned } from 'lucide-react'
import { Link } from '../../app/router'
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis'
import type { RoutePoint } from '../../types/routePoint'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { StatusMessage } from '../ui/StatusMessage'

interface NextPointGuideProps {
  currentPoint?: RoutePoint
  nextPoint?: RoutePoint
  previousPoint?: RoutePoint
}

export function NextPointGuide({
  currentPoint,
  nextPoint,
  previousPoint,
}: NextPointGuideProps) {
  const speech = useSpeechSynthesis()
  const guidance = nextPoint
    ? currentPoint?.stepInstruction ||
      `Siguiente punto: ${nextPoint.name}. ${nextPoint.stepInstruction}`
    : 'Has llegado al final de la ruta.'

  return (
    <Card className="next-guide" aria-labelledby="next-guide-title">
      <div className="section-heading">
        <p className="eyebrow">Cómo continuar</p>
        <h2 id="next-guide-title">Siguiente punto</h2>
      </div>

      <p className="instruction-text">{guidance}</p>
      <p>Avanza por el sendero principal. Pide apoyo si necesitas confirmar la dirección.</p>

      <div className="button-grid">
        <Button
          variant="secondary"
          size="large"
          onClick={() => speech.speak(guidance)}
          aria-label="Escuchar indicación hacia el siguiente punto"
        >
          <Ear aria-hidden="true" size={20} />
          Escuchar indicación
        </Button>

        {nextPoint?.kind === 'station' && nextPoint.code ? (
          <Link
            className="button button-primary button-large"
            to={`/e/${nextPoint.code}`}
            aria-label={`Ya llegué a ${nextPoint.name}`}
          >
            <Footprints aria-hidden="true" size={20} />
            Ya llegué
          </Link>
        ) : (
          <Button
            variant="primary"
            size="large"
            onClick={() => nextPoint && speech.speak(nextPoint.shortInstruction)}
            disabled={!nextPoint}
          >
            <Footprints aria-hidden="true" size={20} />
            Ya llegué
          </Button>
        )}

        <Link
          className="button button-secondary button-large"
          to="/map"
          aria-label="Volver al mapa accesible"
        >
          <MapPinned aria-hidden="true" size={20} />
          Volver al mapa
        </Link>
      </div>

      {previousPoint ? (
        <p className="secondary-note">Punto anterior: {previousPoint.name}</p>
      ) : null}

      {speech.isSpeaking ? (
        <Button variant="quiet" onClick={speech.stop}>
          Detener lectura
        </Button>
      ) : null}
      {speech.message ? <StatusMessage>{speech.message}</StatusMessage> : null}
    </Card>
  )
}

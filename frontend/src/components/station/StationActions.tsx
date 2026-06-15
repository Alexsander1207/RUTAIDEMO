import { HandHelping, Home, MapPinned, MoveLeft, MoveRight } from 'lucide-react'
import { Link } from '../../app/router'
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis'
import type { RoutePoint } from '../../types/routePoint'
import type { Station } from '../../types/station'
import { Button } from '../ui/Button'
import { StatusMessage } from '../ui/StatusMessage'

interface StationActionsProps {
  station: Station
  nextPoint?: RoutePoint
  previousPoint?: RoutePoint
}

export function StationActions({
  station,
  nextPoint,
  previousPoint,
}: StationActionsProps) {
  const speech = useSpeechSynthesis()
  const stationId = station.station_id || station.id || station.code

  return (
    <section className="station-actions" aria-label="Acciones de estación">
      <div className="button-grid">
        {nextPoint?.kind === 'station' && nextPoint.code ? (
          <Link
            className="button button-primary button-large"
            to={`/e/${nextPoint.code}`}
            aria-label={`Continuar hacia ${nextPoint.name}`}
          >
            <MoveRight aria-hidden="true" size={20} />
            Continuar
          </Link>
        ) : (
          <Link
            className="button button-primary button-large"
            to="/map#ayuda"
            aria-label="Salir del recorrido accesible"
          >
            <MoveRight aria-hidden="true" size={20} />
            Salir del recorrido
          </Link>
        )}

        <Link
          className="button button-secondary button-large"
          to="/map"
          aria-label="Volver al mapa accesible"
        >
          <MapPinned aria-hidden="true" size={20} />
          Volver al mapa
        </Link>

        {previousPoint?.kind === 'station' && previousPoint.code ? (
          <Link
            className="button button-secondary button-large"
            to={`/e/${previousPoint.code}`}
            aria-label={`Volver a ${previousPoint.name}`}
          >
            <MoveLeft aria-hidden="true" size={20} />
            Punto anterior
          </Link>
        ) : null}

        <Button
          variant="secondary"
          size="large"
          onClick={() =>
            speech.speak(
              'Pide apoyo al guía o acompañante para confirmar tu ubicación y continuar con seguridad.',
            )
          }
          aria-label="Pedir apoyo en esta estación"
        >
          <HandHelping aria-hidden="true" size={20} />
          Necesito ayuda
        </Button>

        <Link
          className="button button-quiet button-large"
          to={`/report/${stationId}`}
          aria-label={`Reportar barrera en ${station.name}`}
        >
          Reportar barrera
        </Link>

        <Link
          className="button button-quiet button-large"
          to="/"
          aria-label="Volver al inicio de RUTAIDEMO"
        >
          <Home aria-hidden="true" size={20} />
          Volver al inicio
        </Link>
      </div>

      {speech.message ? <StatusMessage>{speech.message}</StatusMessage> : null}
    </section>
  )
}

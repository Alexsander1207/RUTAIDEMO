import { Link, useRouter } from '../app/router'
import { AudioGuidePanel } from '../components/station/AudioGuidePanel'
import { AssistantPanel } from '../components/station/AssistantPanel'
import { SafetyPanel } from '../components/station/SafetyPanel'
import { StationActions } from '../components/station/StationActions'
import { StationHeader } from '../components/station/StationHeader'
import { StationProgress } from '../components/station/StationProgress'
import { TouchResourcePanel } from '../components/station/TouchResourcePanel'
import { WrittenGuidePanel } from '../components/station/WrittenGuidePanel'
import { NextPointGuide } from '../components/map/NextPointGuide'
import { ErrorState } from '../components/ui/ErrorState'
import { LoadingState } from '../components/ui/LoadingState'
import { StatusMessage } from '../components/ui/StatusMessage'
import {
  getNextRoutePoint,
  getPreviousRoutePoint,
  getPrototypeStationContext,
  getRoutePointByCode,
} from '../data/routePointsPrototype'
import { useStationContext } from '../hooks/useStationContext'

export function StationPage() {
  const {
    location: { params },
  } = useRouter()
  const code = params.code
  const stationQuery = useStationContext(code)
  const prototypeContext = code ? getPrototypeStationContext(code) : undefined
  const context = stationQuery.data?.context ?? prototypeContext
  const isPrototype = !stationQuery.data
  const routePoint = code ? getRoutePointByCode(code) : undefined
  const nextPoint = routePoint ? getNextRoutePoint(routePoint) : undefined
  const previousPoint = routePoint ? getPreviousRoutePoint(routePoint) : undefined

  if (!context) {
    return (
      <div className="page">
        <h1>Estación no encontrada</h1>
        <ErrorState
          message="No existe contenido local para este código y el backend no entregó información."
          action={
            <Link className="button button-primary button-large" to="/map">
              Volver al mapa
            </Link>
          }
        />
      </div>
    )
  }

  const station = context.station
  const stationId = station.station_id || station.id || station.code
  const isFinalStation = station.code === '003'

  return (
    <div className="page station-page">
      <section className="page-intro" aria-labelledby="station-title">
        <StationProgress current={station.order} total={3} />
        <h1 id="station-title">Estación {station.order} de 3</h1>
        <p>
          Primero confirma dónde estás. Luego escucha o lee la guía, revisa el
          recurso táctil, seguridad y avance.
        </p>
      </section>

      {stationQuery.isLoading ? (
        <LoadingState label="Consultando estación en el backend." />
      ) : null}

      {stationQuery.isError ? (
        <ErrorState
          title="Backend no disponible para esta estación."
          message="Se muestra contenido prototipo local marcado como tal. La app no usa una integración falsa y permite volver al mapa."
          action={
            <Link className="button button-secondary button-large" to="/map">
              Volver al mapa
            </Link>
          }
        />
      ) : null}

      <StationHeader station={station} isPrototype={isPrototype} />

      {isPrototype ? (
        <StatusMessage variant="prototype">
          Contenido prototipo local para mantener el flujo navegable mientras
          FastAPI entrega GET /api/stations/by-code/{station.code} y GET
          /api/stations/{stationId}/context.
        </StatusMessage>
      ) : null}

      {isFinalStation ? (
        <section className="closing-panel" aria-labelledby="closing-title">
          <h2 id="closing-title">Has llegado al final de la ruta accesible.</h2>
          <p>Puedes pedir apoyo para salir o continuar con el guía.</p>
          <p>Si encontraste una barrera, puedes reportarla.</p>
          <div className="button-grid">
            <Link className="button button-primary button-large" to="/map">
              Volver al mapa
            </Link>
            <Link
              className="button button-secondary button-large"
              to={`/report/${stationId}`}
            >
              Reportar barrera
            </Link>
            <Link className="button button-secondary button-large" to="/">
              Volver al inicio
            </Link>
          </div>
        </section>
      ) : null}

      <div className="station-grid">
        <section id="audio">
          <AudioGuidePanel audio={context.audio} />
        </section>
        <WrittenGuidePanel context={context} />
        <TouchResourcePanel touch={context.touch} />
        <section id="seguridad">
          <SafetyPanel safety={context.safety} />
        </section>
        <section id="assistant">
          <AssistantPanel stationId={stationId} />
        </section>
        <NextPointGuide
          currentPoint={routePoint}
          nextPoint={nextPoint}
          previousPoint={previousPoint}
        />
      </div>

      <StationActions
        station={station}
        nextPoint={nextPoint}
        previousPoint={previousPoint}
      />
    </div>
  )
}

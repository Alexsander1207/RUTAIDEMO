import { useMemo, useState } from 'react'
import { AccessibilityPreferences } from '../components/accessibility/AccessibilityPreferences'
import { AccessibleMap } from '../components/map/AccessibleMap'
import { AccessiblePointList } from '../components/map/AccessiblePointList'
import { NextPointGuide } from '../components/map/NextPointGuide'
import { StatusMessage } from '../components/ui/StatusMessage'
import {
  getNextRoutePoint,
  getPreviousRoutePoint,
  routePointsPrototype,
} from '../data/routePointsPrototype'
import { useStations } from '../hooks/useStations'
import type { RoutePoint } from '../types/routePoint'

export function AccessibleMapPage() {
  const [selectedPoint, setSelectedPoint] = useState<RoutePoint>(
    routePointsPrototype[0],
  )
  const stationsQuery = useStations()

  const nextPoint = useMemo(
    () => getNextRoutePoint(selectedPoint),
    [selectedPoint],
  )
  const previousPoint = useMemo(
    () => getPreviousRoutePoint(selectedPoint),
    [selectedPoint],
  )

  return (
    <div className="page map-page">
      <section className="page-intro" aria-labelledby="map-title">
        <p className="eyebrow">Recorrido accesible</p>
        <h1 id="map-title">Mapa accesible de la ruta</h1>
        <p>
          Selecciona un punto, usa la lista accesible o sigue la guía paso a
          paso. La ruta no depende de un mapa real ni de GPS.
        </p>
      </section>

      <nav className="section-tabs" aria-label="Secciones de orientación">
        <a href="#mapa">Mapa</a>
        <a href="#lista">Lista</a>
        <a href="#pasos">Paso a paso</a>
        <a href="#preferencias">Preferencias</a>
        <a href="#ayuda">Ayuda</a>
      </nav>

      {stationsQuery.isError ? (
        <StatusMessage variant="prototype">
          No se pudo conectar con GET /api/stations. Se muestra el recorrido
          prototipo local mientras el backend queda disponible.
        </StatusMessage>
      ) : null}

      {stationsQuery.isSuccess ? (
        <StatusMessage variant="success">
          Backend conectado para estaciones. El mapa mantiene puntos prototipo
          hasta que el backend entregue geometría accesible.
        </StatusMessage>
      ) : null}

      <section id="mapa" className="content-section" aria-labelledby="visual-map-title">
        <div className="section-heading">
          <h2 id="visual-map-title">Mapa visual simulado</h2>
          <p>
            Cada punto también aparece en la lista accesible. No necesitas usar
            solo el plano visual para completar el recorrido.
          </p>
        </div>
        <AccessibleMap
          points={routePointsPrototype}
          selectedPoint={selectedPoint}
          onSelectPoint={setSelectedPoint}
        />
      </section>

      <section id="lista" className="content-section">
        <AccessiblePointList
          points={routePointsPrototype}
          selectedPointId={selectedPoint.id}
          onSelectPoint={setSelectedPoint}
        />
      </section>

      <section id="pasos" className="content-section">
        <NextPointGuide
          currentPoint={selectedPoint}
          nextPoint={nextPoint}
          previousPoint={previousPoint}
        />
      </section>

      <section id="preferencias" className="content-section">
        <AccessibilityPreferences compact />
      </section>

      <section id="ayuda" className="content-section" aria-labelledby="help-title">
        <div className="section-heading">
          <h2 id="help-title">Ayuda durante el recorrido</h2>
          <p>
            Pide apoyo al guía o acompañante si necesitas confirmar tu ubicación,
            retomar la ruta o salir del recorrido.
          </p>
        </div>
        <StatusMessage variant="prototype">
          Preparado para integración con QR, NFC o NaviLens. Próxima mejora:
          indicaciones auditivas avanzadas.
        </StatusMessage>
      </section>
    </div>
  )
}

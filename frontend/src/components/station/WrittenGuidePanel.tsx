import { useAccessibilityPreferences } from '../../hooks/useAccessibilityPreferences'
import type { StationContext } from '../../types/station'
import { Card } from '../ui/Card'

interface WrittenGuidePanelProps {
  context: StationContext
}

export function WrittenGuidePanel({ context }: WrittenGuidePanelProps) {
  const { preferences } = useAccessibilityPreferences()
  const shortVersion = context.audio?.short_version
  const longGuide =
    context.written_guide ||
    context.station.description_long ||
    'Estás en esta estación. Puedes continuar con la guía escrita y pedir apoyo si lo necesitas.'

  return (
    <Card className="station-panel" aria-labelledby="written-guide-title">
      <div className="section-heading">
        <p className="eyebrow">Lectura</p>
        <h2 id="written-guide-title">Guía escrita</h2>
      </div>

      {preferences.shortFirst && shortVersion ? (
        <div className="text-block priority-block">
          <h3>Versión corta</h3>
          <p>{shortVersion}</p>
        </div>
      ) : null}

      <div className="text-block">
        <p>{longGuide}</p>
      </div>

      <ul className="instruction-list">
        <li>Estás en {context.station.name}.</li>
        {context.next_station ? (
          <li>El siguiente punto es {context.next_station.name}.</li>
        ) : (
          <li>Has llegado al final de la ruta accesible.</li>
        )}
        <li>Pide apoyo si lo necesitas.</li>
      </ul>
    </Card>
  )
}

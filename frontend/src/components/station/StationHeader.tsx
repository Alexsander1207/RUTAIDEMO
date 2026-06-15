import type { Station } from '../../types/station'
import { Badge } from '../ui/Badge'

interface StationHeaderProps {
  station: Station
  isPrototype: boolean
}

export function StationHeader({ station, isPrototype }: StationHeaderProps) {
  return (
    <section className="station-header-panel" aria-labelledby="station-name">
      <div>
        <p className="eyebrow">{station.type}</p>
        <h2 id="station-name">{station.name}</h2>
        {station.objective ? <p>{station.objective}</p> : null}
      </div>
      <div className="badge-row">
        <Badge tone="available">Disponible</Badge>
        {isPrototype ? <Badge tone="prototype">Prototipo local</Badge> : null}
      </div>
    </section>
  )
}

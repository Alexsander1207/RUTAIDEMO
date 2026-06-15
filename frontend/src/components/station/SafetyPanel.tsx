import type { SafetyContext } from '../../types/station'
import { Card } from '../ui/Card'
import { StatusMessage } from '../ui/StatusMessage'

interface SafetyPanelProps {
  safety?: SafetyContext | null
}

export function SafetyPanel({ safety }: SafetyPanelProps) {
  const alerts = safety?.alerts ?? []

  return (
    <Card className="station-panel" aria-labelledby="safety-title">
      <div className="section-heading">
        <p className="eyebrow">Seguridad contextual</p>
        <h2 id="safety-title">Antes de avanzar</h2>
      </div>

      {alerts.length === 0 ? (
        <StatusMessage>
          No hay alertas adicionales registradas para esta estación.
        </StatusMessage>
      ) : (
        <ul className="safety-list">
          {alerts.map((alert) => (
            <li key={alert.id ?? alert.label}>
              <strong>{alert.label}</strong>
              {alert.description ? <p>{alert.description}</p> : null}
            </li>
          ))}
        </ul>
      )}

      <dl className="safety-details">
        {safety?.care_zone ? (
          <div>
            <dt>Zona de cuidado</dt>
            <dd>{safety.care_zone}</dd>
          </div>
        ) : null}
        {safety?.support_recommended ? (
          <div>
            <dt>Apoyo recomendado</dt>
            <dd>{safety.support_recommended}</dd>
          </div>
        ) : null}
        {safety?.next_safe_point ? (
          <div>
            <dt>Siguiente punto seguro</dt>
            <dd>{safety.next_safe_point}</dd>
          </div>
        ) : null}
      </dl>
    </Card>
  )
}

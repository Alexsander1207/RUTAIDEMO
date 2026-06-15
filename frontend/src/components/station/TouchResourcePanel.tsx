import type { TouchResource } from '../../types/station'
import { Card } from '../ui/Card'
import { StatusMessage } from '../ui/StatusMessage'

interface TouchResourcePanelProps {
  touch?: TouchResource | null
}

export function TouchResourcePanel({ touch }: TouchResourcePanelProps) {
  return (
    <Card className="station-panel" aria-labelledby="touch-title">
      <div className="section-heading">
        <p className="eyebrow">Exploración táctil</p>
        <h2 id="touch-title">Qué puedes explorar</h2>
      </div>

      {!touch ? (
        <StatusMessage>
          Esta estación no tiene recurso táctil disponible. Continúa con la guía
          escrita o pide apoyo si lo necesitas.
        </StatusMessage>
      ) : (
        <div className="definition-list">
          {touch.touch_allowed ? (
            <StatusMessage variant="success">
              Puedes explorar este recurso táctil.
            </StatusMessage>
          ) : (
            <StatusMessage>
              Este recurso no está disponible para exploración táctil directa.
            </StatusMessage>
          )}
          <dl>
            <div>
              <dt>Recurso</dt>
              <dd>{touch.name || 'Recurso táctil de la estación'}</dd>
            </div>
            <div>
              <dt>Tipo</dt>
              <dd>{touch.type || 'Recurso de orientación'}</dd>
            </div>
            <div>
              <dt>Instrucción</dt>
              <dd>{touch.instruction || 'Pide apoyo antes de explorar.'}</dd>
            </div>
            {touch.restriction ? (
              <div>
                <dt>Restricción</dt>
                <dd>{touch.restriction}</dd>
              </div>
            ) : null}
            {touch.material ? (
              <div>
                <dt>Material</dt>
                <dd>{touch.material}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      )}
    </Card>
  )
}

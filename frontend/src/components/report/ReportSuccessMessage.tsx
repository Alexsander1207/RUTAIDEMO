import { Link } from '../../app/router'
import { StatusMessage } from '../ui/StatusMessage'

export function ReportSuccessMessage() {
  return (
    <div className="success-panel">
      <StatusMessage variant="success">
        Reporte enviado. Gracias por ayudar a mejorar la ruta.
      </StatusMessage>
      <div className="button-grid">
        <Link className="button button-primary button-large" to="/map">
          Volver al mapa
        </Link>
        <Link className="button button-secondary button-large" to="/">
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}

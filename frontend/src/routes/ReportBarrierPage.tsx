import { useState } from 'react'
import { Link, useRouter } from '../app/router'
import { BarrierReportForm } from '../components/report/BarrierReportForm'
import { ReportSuccessMessage } from '../components/report/ReportSuccessMessage'
import { Card } from '../components/ui/Card'

export function ReportBarrierPage() {
  const {
    location: { params },
  } = useRouter()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const stationId = params.stationId || 'EST-000'

  return (
    <div className="page report-page">
      <section className="page-intro" aria-labelledby="report-title">
        <p className="eyebrow">Reporte anónimo</p>
        <h1 id="report-title">Reportar barrera</h1>
        <p>
          Estación asociada: <strong>{stationId}</strong>. No ingreses nombre,
          DNI, correo, teléfono ni ubicación personal.
        </p>
      </section>

      <Card>
        {isSubmitted ? (
          <ReportSuccessMessage />
        ) : (
          <BarrierReportForm
            stationId={stationId}
            onSuccess={() => setIsSubmitted(true)}
          />
        )}
      </Card>

      <div className="action-row">
        <Link className="button button-secondary button-large" to="/map">
          Volver al mapa
        </Link>
      </div>
    </div>
  )
}

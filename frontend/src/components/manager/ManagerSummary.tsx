import type { BarrierReport } from '../../types/report'
import { Card } from '../ui/Card'

interface ManagerSummaryProps {
  reports: BarrierReport[]
}

function isOpenReport(report: BarrierReport) {
  return ['abierto', 'open', 'nuevo', 'new', 'en_revision'].includes(
    report.status.toLowerCase(),
  )
}

export function ManagerSummary({ reports }: ManagerSummaryProps) {
  const openReports = reports.filter(isOpenReport).length

  return (
    <section className="summary-grid" aria-label="Resumen de reportes">
      <Card>
        <p className="eyebrow">Total</p>
        <strong className="metric">{reports.length}</strong>
        <p>reportes recibidos</p>
      </Card>
      <Card>
        <p className="eyebrow">Abiertos</p>
        <strong className="metric">{openReports}</strong>
        <p>reportes por revisar</p>
      </Card>
    </section>
  )
}

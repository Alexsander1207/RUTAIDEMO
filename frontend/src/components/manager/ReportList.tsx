import type { BarrierReport } from '../../types/report'
import { Badge } from '../ui/Badge'
import { StatusMessage } from '../ui/StatusMessage'

interface ReportListProps {
  reports: BarrierReport[]
}

function formatDate(value: string) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export function ReportList({ reports }: ReportListProps) {
  if (reports.length === 0) {
    return (
      <StatusMessage>
        No hay reportes registrados para mostrar en este momento.
      </StatusMessage>
    )
  }

  return (
    <section className="report-list" aria-labelledby="report-list-title">
      <div className="section-heading">
        <h2 id="report-list-title">Últimos reportes</h2>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Estación</th>
              <th scope="col">Categoría</th>
              <th scope="col">Detalle</th>
              <th scope="col">Estado</th>
              <th scope="col">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.report_id}>
                <td>{report.station_id}</td>
                <td>{report.category}</td>
                <td>{report.detail || 'Sin detalle adicional'}</td>
                <td>
                  <Badge tone="support">{report.status}</Badge>
                </td>
                <td>{formatDate(report.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

import { Link } from '../app/router'
import { ManagerSummary } from '../components/manager/ManagerSummary'
import { ReportList } from '../components/manager/ReportList'
import { ErrorState } from '../components/ui/ErrorState'
import { LoadingState } from '../components/ui/LoadingState'
import { StatusMessage } from '../components/ui/StatusMessage'
import { useBarrierReports } from '../hooks/useBarrierReports'

export function ManagerPage() {
  const reportsQuery = useBarrierReports()
  const reports = reportsQuery.data ?? []

  return (
    <div className="page manager-page">
      <section className="page-intro" aria-labelledby="manager-title">
        <p className="eyebrow">Vista administrativa</p>
        <h1 id="manager-title">Panel gestor RUTAIDEMO</h1>
        <p>No forma parte del recorrido del visitante.</p>
      </section>

      {reportsQuery.isLoading ? (
        <LoadingState label="Cargando reportes de accesibilidad." />
      ) : null}

      {reportsQuery.isError ? (
        <ErrorState
          title="No se pudieron cargar los reportes."
          message="GET /api/reports aún no respondió. La vista queda preparada para integrarse cuando el backend esté disponible."
          action={
            <Link className="button button-secondary button-large" to="/map">
              Volver al mapa
            </Link>
          }
        />
      ) : null}

      <StatusMessage>
        Uso interno para revisar reportes de accesibilidad de la ruta.
      </StatusMessage>

      <ManagerSummary reports={reports} />
      <ReportList reports={reports} />
    </div>
  )
}

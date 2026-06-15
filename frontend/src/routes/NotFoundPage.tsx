import { Link } from '../app/router'
import { ErrorState } from '../components/ui/ErrorState'

export function NotFoundPage() {
  return (
    <div className="page">
      <h1>Página no encontrada</h1>
      <ErrorState
        message="La ruta solicitada no existe dentro de RUTAIDEMO."
        action={
          <Link className="button button-primary button-large" to="/map">
            Volver al mapa accesible
          </Link>
        }
      />
    </div>
  )
}

import { API_BASE_URL } from '../../services/apiClient'
import { Link } from '../../app/router'

export function Footer() {
  return (
    <footer className="app-footer">
      <div>
        <strong>RUTAIDEMO</strong>
        <p>Base frontend preparada para FastAPI + Supabase.</p>
      </div>
      <div>
        <p>Backend esperado: {API_BASE_URL}</p>
        <Link to="/manager">Acceso para gestores</Link>
      </div>
    </footer>
  )
}

import { Link, useRouter } from '../../app/router'

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/map', label: 'Mapa accesible' },
]

export function Header() {
  const {
    location: { pathname },
  } = useRouter()

  return (
    <header className="app-header">
      <div className="header-inner">
        <Link className="brand-link" to="/" aria-label="Ir al inicio de RUTAIDEMO">
          <span className="brand-mark" aria-hidden="true">
            R
          </span>
          <span>
            <strong>RUTAIDEMO</strong>
            <small>Orientación accesible</small>
          </span>
        </Link>

        <nav className="top-nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={pathname === item.to ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

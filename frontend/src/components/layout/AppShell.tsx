import type { ReactNode } from 'react'
import { Headphones, HelpCircle, List, Map, MessageCircle } from 'lucide-react'
import { Link, useRouter } from '../../app/router'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'

export function AppShell({ children }: { children: ReactNode }) {
  const {
    location: { pathname, hash },
  } = useRouter()
  const stationPath = pathname.startsWith('/e/') ? pathname : '/e/001'
  const bottomItems = [
    {
      to: '/map#mapa',
      label: 'Mapa',
      ariaLabel: 'Abrir mapa accesible de la ruta',
      icon: Map,
      match: (currentPath: string, currentHash: string) =>
        currentPath === '/map' && (currentHash === '' || currentHash === '#mapa'),
    },
    {
      to: '/map#lista',
      label: 'Puntos',
      ariaLabel: 'Abrir lista accesible de puntos',
      icon: List,
      match: (currentPath: string, currentHash: string) =>
        currentPath === '/map' && currentHash === '#lista',
    },
    {
      to: `${stationPath}#audio`,
      label: 'Audio',
      ariaLabel: 'Abrir audio guía de la estación actual',
      icon: Headphones,
      match: (currentPath: string, currentHash: string) =>
        currentPath.startsWith('/e/') && currentHash === '#audio',
    },
    {
      to: `${stationPath}#assistant`,
      label: 'Asistente',
      ariaLabel: 'Abrir asistente guiado de la estación actual',
      icon: MessageCircle,
      match: (currentPath: string, currentHash: string) =>
        currentPath.startsWith('/e/') && currentHash === '#assistant',
    },
    {
      to: '/map#ayuda',
      label: 'Ayuda',
      ariaLabel: 'Abrir ayuda del recorrido accesible',
      icon: HelpCircle,
      match: (currentPath: string, currentHash: string) =>
        currentHash === '#ayuda' || currentPath.startsWith('/report/'),
    },
  ]

  return (
    <div className="app-shell">
      <SkipLink />
      <Header />
      <main id="main-content" className="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />

      <nav className="bottom-tabs" aria-label="Secciones principales">
        {bottomItems.map((item) => {
          const Icon = item.icon
          const isActive = item.match(pathname, hash)

          return (
            <Link
              key={item.label}
              to={item.to}
              aria-label={item.ariaLabel}
              aria-current={isActive ? 'page' : undefined}
              className={isActive ? 'bottom-tab active' : 'bottom-tab'}
            >
              <Icon aria-hidden="true" size={20} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

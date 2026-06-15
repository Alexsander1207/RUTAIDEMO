import { useEffect } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { AccessibleMapPage } from '../routes/AccessibleMapPage'
import { HomePage } from '../routes/HomePage'
import { ManagerPage } from '../routes/ManagerPage'
import { NotFoundPage } from '../routes/NotFoundPage'
import { ReportBarrierPage } from '../routes/ReportBarrierPage'
import { StationPage } from '../routes/StationPage'
import { useRouter } from './router'

const pageTitles = {
  home: 'RUTAIDEMO',
  map: 'Mapa accesible - RUTAIDEMO',
  station: 'Estación - RUTAIDEMO',
  report: 'Reporte de barrera - RUTAIDEMO',
  manager: 'Panel gestor - RUTAIDEMO',
  'not-found': 'Página no encontrada - RUTAIDEMO',
}

function renderRoute(routeId: keyof typeof pageTitles) {
  if (routeId === 'home') {
    return <HomePage />
  }

  if (routeId === 'map') {
    return <AccessibleMapPage />
  }

  if (routeId === 'station') {
    return <StationPage />
  }

  if (routeId === 'report') {
    return <ReportBarrierPage />
  }

  if (routeId === 'manager') {
    return <ManagerPage />
  }

  return <NotFoundPage />
}

function App() {
  const { location } = useRouter()

  useEffect(() => {
    document.title = pageTitles[location.routeId]

    if (location.hash) {
      window.setTimeout(() => {
        const target = document.getElementById(location.hash.slice(1))
        target?.scrollIntoView({ block: 'start' })
      }, 0)
      return
    }

    window.scrollTo({ top: 0 })
  }, [location])

  return <AppShell>{renderRoute(location.routeId)}</AppShell>
}

export default App

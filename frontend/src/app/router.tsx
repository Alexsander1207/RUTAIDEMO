/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

export type RouteId =
  | 'home'
  | 'map'
  | 'station'
  | 'report'
  | 'manager'
  | 'not-found'

export interface RouteLocation {
  pathname: string
  hash: string
  routeId: RouteId
  params: Record<string, string>
}

interface RouterContextValue {
  location: RouteLocation
  navigate: (to: string, options?: { replace?: boolean }) => void
}

const RouterContext = createContext<RouterContextValue | null>(null)

function resolveLocation(): RouteLocation {
  const { pathname, hash } = window.location
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const stationMatch = normalizedPath.match(/^\/e\/([^/]+)$/)
  const reportMatch = normalizedPath.match(/^\/report\/([^/]+)$/)

  if (normalizedPath === '/') {
    return { pathname: normalizedPath, hash, routeId: 'home', params: {} }
  }

  if (normalizedPath === '/map') {
    return { pathname: normalizedPath, hash, routeId: 'map', params: {} }
  }

  if (stationMatch) {
    return {
      pathname: normalizedPath,
      hash,
      routeId: 'station',
      params: { code: decodeURIComponent(stationMatch[1]) },
    }
  }

  if (reportMatch) {
    return {
      pathname: normalizedPath,
      hash,
      routeId: 'report',
      params: { stationId: decodeURIComponent(reportMatch[1]) },
    }
  }

  if (normalizedPath === '/manager') {
    return { pathname: normalizedPath, hash, routeId: 'manager', params: {} }
  }

  return { pathname: normalizedPath, hash, routeId: 'not-found', params: {} }
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<RouteLocation>(resolveLocation)

  const syncLocation = useCallback(() => {
    setLocation(resolveLocation())
  }, [])

  useEffect(() => {
    window.addEventListener('popstate', syncLocation)
    window.addEventListener('hashchange', syncLocation)

    return () => {
      window.removeEventListener('popstate', syncLocation)
      window.removeEventListener('hashchange', syncLocation)
    }
  }, [syncLocation])

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      if (options?.replace) {
        window.history.replaceState(null, '', to)
      } else {
        window.history.pushState(null, '', to)
      }

      syncLocation()
    },
    [syncLocation],
  )

  const value = useMemo(
    () => ({
      location,
      navigate,
    }),
    [location, navigate],
  )

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  )
}

export function useRouter() {
  const context = useContext(RouterContext)

  if (!context) {
    throw new Error('useRouter debe usarse dentro de RouterProvider.')
  }

  return context
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  replace?: boolean
}

export function Link({ to, replace, onClick, ...props }: LinkProps) {
  const { navigate } = useRouter()

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      props.target
    ) {
      return
    }

    event.preventDefault()
    navigate(to, { replace })
  }

  return <a href={to} onClick={handleClick} {...props} />
}

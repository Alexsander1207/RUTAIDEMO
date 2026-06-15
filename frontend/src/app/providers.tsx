import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { RouterProvider } from './router'
import { AccessibilityPreferencesProvider } from '../hooks/useAccessibilityPreferences'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
})

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AccessibilityPreferencesProvider>
        <RouterProvider>{children}</RouterProvider>
      </AccessibilityPreferencesProvider>
    </QueryClientProvider>
  )
}

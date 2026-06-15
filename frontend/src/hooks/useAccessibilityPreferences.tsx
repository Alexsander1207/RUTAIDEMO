/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type {
  AccessibilityPreferences,
  OrientationMode,
} from '../types/accessibility'

const STORAGE_KEY = 'rutai-accessibility-preferences'

const defaultPreferences: AccessibilityPreferences = {
  largeText: false,
  highContrast: false,
  reduceMotion: false,
  preferWritten: false,
  preferAudio: true,
  speechEnabled: false,
  shortFirst: false,
  stepByStep: true,
  orientationMode: 'audio',
}

interface AccessibilityPreferencesContextValue {
  preferences: AccessibilityPreferences
  updatePreference: <Key extends keyof AccessibilityPreferences>(
    key: Key,
    value: AccessibilityPreferences[Key],
  ) => void
  setOrientationMode: (mode: OrientationMode) => void
  resetPreferences: () => void
}

const AccessibilityPreferencesContext =
  createContext<AccessibilityPreferencesContextValue | null>(null)

function readStoredPreferences(): AccessibilityPreferences {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)

    if (!storedValue) {
      return defaultPreferences
    }

    const parsedValue =
      JSON.parse(storedValue) as Partial<AccessibilityPreferences>

    return {
      ...defaultPreferences,
      ...parsedValue,
    }
  } catch {
    return defaultPreferences
  }
}

function modeToPreferences(
  mode: OrientationMode,
  current: AccessibilityPreferences,
): AccessibilityPreferences {
  return {
    ...current,
    orientationMode: mode,
    preferAudio: mode === 'audio',
    preferWritten: mode === 'text' || mode === 'short' || mode === 'steps',
    shortFirst: mode === 'short',
    stepByStep: mode === 'steps',
  }
}

export function AccessibilityPreferencesProvider({
  children,
}: {
  children: ReactNode
}) {
  const [preferences, setPreferences] =
    useState<AccessibilityPreferences>(readStoredPreferences)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))

    const root = document.documentElement
    root.dataset.largeText = String(preferences.largeText)
    root.dataset.highContrast = String(preferences.highContrast)
    root.dataset.reduceMotion = String(preferences.reduceMotion)
    root.dataset.preferWritten = String(preferences.preferWritten)
  }, [preferences])

  const value = useMemo<AccessibilityPreferencesContextValue>(
    () => ({
      preferences,
      updatePreference: (key, preferenceValue) => {
        setPreferences((current) => ({
          ...current,
          [key]: preferenceValue,
        }))
      },
      setOrientationMode: (mode) => {
        setPreferences((current) => modeToPreferences(mode, current))
      },
      resetPreferences: () => setPreferences(defaultPreferences),
    }),
    [preferences],
  )

  return (
    <AccessibilityPreferencesContext.Provider value={value}>
      {children}
    </AccessibilityPreferencesContext.Provider>
  )
}

export function useAccessibilityPreferences() {
  const context = useContext(AccessibilityPreferencesContext)

  if (!context) {
    throw new Error(
      'useAccessibilityPreferences debe usarse dentro de AccessibilityPreferencesProvider.',
    )
  }

  return context
}

import type { AccessibilityPreferences as Preferences } from '../../types/accessibility'
import { Button } from '../ui/Button'
import { useAccessibilityPreferences } from '../../hooks/useAccessibilityPreferences'

type BooleanPreferenceKey = Exclude<keyof Preferences, 'orientationMode'>

const preferenceOptions: Array<{
  key: BooleanPreferenceKey
  label: string
  description: string
}> = [
  {
    key: 'largeText',
    label: 'Modo texto grande',
    description: 'Aumenta el tamaño base de lectura.',
  },
  {
    key: 'highContrast',
    label: 'Modo alto contraste',
    description: 'Refuerza contraste de texto, bordes y controles.',
  },
  {
    key: 'reduceMotion',
    label: 'Reducir animaciones',
    description: 'Evita transiciones largas o movimiento no esencial.',
  },
  {
    key: 'preferWritten',
    label: 'Preferir guía escrita',
    description: 'Prioriza texto antes que audio.',
  },
  {
    key: 'preferAudio',
    label: 'Preferir audio',
    description: 'Prioriza acciones de escucha bajo tu control.',
  },
  {
    key: 'speechEnabled',
    label: 'Activar lectura por voz de respuestas',
    description: 'Permite leer respuestas cuando presionas el botón de voz.',
  },
  {
    key: 'shortFirst',
    label: 'Mostrar versión corta primero',
    description: 'Presenta resúmenes antes de textos largos.',
  },
  {
    key: 'stepByStep',
    label: 'Mostrar instrucciones paso a paso',
    description: 'Refuerza orientación por tramos.',
  },
]

const modeOptions = [
  {
    mode: 'audio',
    label: 'Audio',
    description: 'Quiero escuchar la guía cuando yo lo active.',
  },
  {
    mode: 'text',
    label: 'Texto',
    description: 'Prefiero leer la guía en pantalla.',
  },
  {
    mode: 'short',
    label: 'Versión corta',
    description: 'Quiero primero un resumen breve.',
  },
  {
    mode: 'steps',
    label: 'Paso a paso',
    description: 'Necesito instrucciones por tramo.',
  },
] as const

interface AccessibilityPreferencesProps {
  compact?: boolean
}

export function AccessibilityPreferences({
  compact = false,
}: AccessibilityPreferencesProps) {
  const {
    preferences,
    updatePreference,
    setOrientationMode,
    resetPreferences,
  } = useAccessibilityPreferences()

  return (
    <section
      className={`preferences-panel ${compact ? 'preferences-compact' : ''}`}
      aria-labelledby="preferences-title"
    >
      <div className="section-heading">
        <p className="eyebrow">Preferencias</p>
        <h2 id="preferences-title">¿Cómo prefieres recibir la orientación?</h2>
        <p>
          Estas opciones se guardan en este navegador y no requieren cuenta ni
          datos personales.
        </p>
      </div>

      <div className="mode-grid" role="group" aria-label="Modo de experiencia">
        {modeOptions.map((option) => (
          <Button
            key={option.mode}
            variant={
              preferences.orientationMode === option.mode
                ? 'primary'
                : 'secondary'
            }
            size="large"
            aria-pressed={preferences.orientationMode === option.mode}
            aria-label={`${option.label}. ${option.description}`}
            onClick={() => setOrientationMode(option.mode)}
          >
            <span>{option.label}</span>
            <small>{option.description}</small>
          </Button>
        ))}
      </div>

      <div className="preference-list">
        {preferenceOptions.map((option) => (
          <label className="preference-toggle" key={option.key}>
            <input
              type="checkbox"
              checked={Boolean(preferences[option.key])}
              onChange={(event) =>
                updatePreference(option.key, event.currentTarget.checked)
              }
            />
            <span>
              <strong>{option.label}</strong>
              <small>{option.description}</small>
            </span>
          </label>
        ))}
      </div>

      <Button
        variant="quiet"
        onClick={resetPreferences}
        aria-label="Restablecer preferencias de accesibilidad"
      >
        Restablecer preferencias
      </Button>
    </section>
  )
}

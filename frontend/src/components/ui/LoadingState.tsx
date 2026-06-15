interface LoadingStateProps {
  label?: string
}

export function LoadingState({
  label = 'Cargando información de RUTAIDEMO.',
}: LoadingStateProps) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="loading-indicator" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

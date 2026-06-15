import type { ReactNode } from 'react'
import { StatusMessage } from './StatusMessage'

interface ErrorStateProps {
  title?: string
  message: string
  action?: ReactNode
}

export function ErrorState({
  title = 'No se pudo cargar la información.',
  message,
  action,
}: ErrorStateProps) {
  return (
    <div className="error-state">
      <StatusMessage title={title} variant="error">
        {message}
      </StatusMessage>
      {action ? <div className="action-row">{action}</div> : null}
    </div>
  )
}

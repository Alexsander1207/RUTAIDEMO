import type { ReactNode } from 'react'

type StatusVariant = 'info' | 'success' | 'error' | 'prototype'

interface StatusMessageProps {
  title?: string
  children: ReactNode
  variant?: StatusVariant
}

export function StatusMessage({
  title,
  children,
  variant = 'info',
}: StatusMessageProps) {
  const isError = variant === 'error'

  return (
    <div
      className={`status-message status-${variant}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
    >
      {title ? <strong>{title}</strong> : null}
      <p>{children}</p>
    </div>
  )
}

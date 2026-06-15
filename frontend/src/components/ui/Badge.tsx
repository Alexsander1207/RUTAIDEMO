import type { ReactNode } from 'react'

type BadgeTone =
  | 'default'
  | 'available'
  | 'support'
  | 'care'
  | 'complete'
  | 'prototype'

interface BadgeProps {
  tone?: BadgeTone
  children: ReactNode
}

export function Badge({ tone = 'default', children }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

import type { ReactNode } from 'react'
import { BRANDING } from '../../config/branding'

interface AuthPageShellProps {
  children: ReactNode
  className?: string
}

export function AuthPageShell({ children, className = '' }: AuthPageShellProps) {
  return (
    <div
      className={`min-h-screen ${className}`}
      style={{ backgroundColor: BRANDING.authBgColor }}
    >
      {children}
    </div>
  )
}

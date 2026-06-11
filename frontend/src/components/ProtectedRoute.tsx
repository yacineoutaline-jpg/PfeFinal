import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { Role } from '../types'
import { ROLE_HOME_ROUTES } from '../utils/routes'

export function ProtectedRoute({ role, children }: { role?: Role; children: ReactNode }) {
  const { isAuthenticated, auth } = useAuth()

  if (!isAuthenticated || !auth) {
    return <Navigate to="/login" replace />
  }

  if (role && auth.role !== role) {
    return <Navigate to={ROLE_HOME_ROUTES[auth.role]} replace />
  }

  return <>{children}</>
}

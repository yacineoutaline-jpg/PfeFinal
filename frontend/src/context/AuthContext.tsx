import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { logout as logoutApi } from '../api/auth'
import type { AuthState, Role } from '../types'

interface AuthContextValue {
  auth: AuthState | null
  isAuthenticated: boolean
  login: (state: AuthState) => void
  logout: () => Promise<void>
  hasRole: (role: Role) => boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

function loadAuth(): AuthState | null {
  const stored = localStorage.getItem('auth')
  if (!stored) return null
  try {
    return JSON.parse(stored) as AuthState
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState | null>(() => loadAuth())

  const login = useCallback((state: AuthState) => {
    localStorage.setItem('token', state.token)
    localStorage.setItem('auth', JSON.stringify(state))
    setAuth(state)
  }, [])

  const logout = useCallback(async () => {
    try {
      await logoutApi()
    } catch {
      // ignore logout errors
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('auth')
      setAuth(null)
    }
  }, [])

  const hasRole = useCallback((role: Role) => auth?.role === role, [auth])

  const value = useMemo(
    () => ({
      auth,
      isAuthenticated: !!auth,
      login,
      logout,
      hasRole,
    }),
    [auth, login, logout, hasRole]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

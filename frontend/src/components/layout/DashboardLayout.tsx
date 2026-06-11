import { Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Sidebar } from './Sidebar'
import type { Role } from '../../types'

export function DashboardLayout() {
  const { auth } = useAuth()

  if (!auth) return null

  return (
    <div className="min-h-screen">
      <Sidebar role={auth.role as Role} />
      <main className="ml-64 min-h-screen">
        <Outlet />
      </main>
    </div>
  )
}

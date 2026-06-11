import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Users,
  FileText,
  ClipboardList,
  History,
  LayoutDashboard,
  UserCog,
  LogOut,
  User,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { BRANDING } from '../../config/branding'
import type { Role } from '../../types'

interface NavItem {
  to: string
  label: string
  icon: ReactNode
}

const navByRole: Record<Role, NavItem[]> = {
  etudiant: [
    { to: '/etudiant', label: 'Accueil', icon: <LayoutDashboard className="w-5 h-5" /> },
    { to: '/etudiant/suivi', label: 'Mon Suivi', icon: <ClipboardList className="w-5 h-5" /> },
    { to: '/etudiant/historique', label: 'Historique', icon: <History className="w-5 h-5" /> },
  ],
  employe_scolarite: [
    { to: '/employe', label: 'Accueil', icon: <LayoutDashboard className="w-5 h-5" /> },
    { to: '/employe/etudiants', label: 'Gestion Étudiants', icon: <Users className="w-5 h-5" /> },
    { to: '/employe/diplomes', label: 'Gestion Diplômes', icon: <FileText className="w-5 h-5" /> },
    { to: '/employe/suivi', label: 'Suivi de Diplômes', icon: <ClipboardList className="w-5 h-5" /> },
    { to: '/employe/historique', label: 'Historique', icon: <History className="w-5 h-5" /> },
  ],
  administrateur: [
    { to: '/admin', label: 'Tableau de bord', icon: <LayoutDashboard className="w-5 h-5" /> },
    { to: '/admin/users', label: 'Utilisateurs', icon: <UserCog className="w-5 h-5" /> },
  ],
}

const roleLabels: Record<Role, string> = {
  etudiant: 'Étudiant',
  employe_scolarite: 'Employé',
  administrateur: 'Administrateur',
}

export function Sidebar({ role }: { role: Role }) {
  const items = navByRole[role]
  const { auth, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface-900 text-white flex flex-col z-40">
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center overflow-hidden p-1 shadow-sm shrink-0">
            <img
              src={BRANDING.logoSrc}
              alt={BRANDING.logoAlt}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h1 className="font-bold text-sm leading-tight text-white">{BRANDING.appName}</h1>
            <p className="text-xs text-white/50">EST</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/etudiant' || item.to === '/employe' || item.to === '/admin'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                ? 'bg-brand-600 text-white'
                : 'text-white/70 hover:text-white hover:bg-white/10'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-4 border-t border-white/10 flex flex-col gap-3">
        {auth && (
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 mb-1">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-brand-400" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{auth.user.name}</p>
              <p className="text-xs text-white/45 truncate">{roleLabels[role]}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors w-full text-left"
        >
          <LogOut className="w-5 h-5" />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  )
}

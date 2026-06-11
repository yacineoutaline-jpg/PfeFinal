import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROLE_HOME_ROUTES } from '../../utils/routes'
import { AuthLogo } from '../../components/auth/AuthLogo'
import { AuthPageShell } from '../../components/auth/AuthPageShell'
import { BRANDING } from '../../config/branding'

export function WelcomePage() {
  const navigate = useNavigate()
  const { isAuthenticated, auth } = useAuth()

  if (isAuthenticated && auth) {
    return <Navigate to={ROLE_HOME_ROUTES[auth.role]} replace />
  }

  return (
    <AuthPageShell className="relative flex flex-col">
      <div className="absolute top-6 right-6 flex gap-3 z-10">
        <button
          type="button"
          onClick={() => navigate('/login/staff')}
          className="px-5 py-2 rounded-lg text-sm font-medium text-white border border-white/30 hover:bg-white/10 transition-colors"
        >
          Espace Admin
        </button>
        <button
          type="button"
          onClick={() => navigate('/login/etudiant')}
          className="px-5 py-2 rounded-lg text-sm font-medium text-white border border-white/30 hover:bg-white/10 transition-colors"
        >
          Espace Etudiant
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 animate-fade-in">
        <div className="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 flex items-center justify-center">
          <AuthLogo
            className="w-full h-full object-contain"
            iconClassName="w-24 h-24 text-white/80"
          />
        </div>
        <h1 className="mt-10 text-3xl sm:text-4xl md:text-5xl font-light text-white/90 tracking-wide">
          {BRANDING.welcomeTitle}
        </h1>
      </div>
    </AuthPageShell>
  )
}

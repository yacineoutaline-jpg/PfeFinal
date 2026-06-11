import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AuthLogo } from './AuthLogo'
import { AuthPageShell } from './AuthPageShell'

interface LoginPageLayoutProps {
  children: ReactNode
}

export function LoginPageLayout({ children }: LoginPageLayoutProps) {
  return (
    <AuthPageShell className="flex flex-col">
      <Link
        to="/login"
        className="absolute top-6 left-6 inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors z-10"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour
      </Link>

      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-5xl flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20">
          <div className="flex-shrink-0 w-56 sm:w-64 lg:w-80">
            <AuthLogo className="w-full h-auto object-contain" />
          </div>

          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </AuthPageShell>
  )
}

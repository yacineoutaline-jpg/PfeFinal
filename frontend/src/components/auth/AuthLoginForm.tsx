import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import type { LoginRole } from '../../pages/auth/types'

interface AuthLoginFormProps {
  role: LoginRole
  email: string
  password: string
  codeApogee: string
  rememberMe: boolean
  error: string
  loading: boolean
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onCodeApogeeChange: (value: string) => void
  onRememberMeChange: (value: boolean) => void
  onSubmit: (e: React.FormEvent) => void
}

export function AuthLoginForm({
  role,
  email,
  password,
  codeApogee,
  rememberMe,
  error,
  loading,
  onEmailChange,
  onPasswordChange,
  onCodeApogeeChange,
  onRememberMeChange,
  onSubmit,
}: AuthLoginFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const isStaff = role === 'staff'

  return (
    <div className="bg-[#5c6370] rounded-2xl px-8 py-10 shadow-2xl animate-slide-up">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm text-white/80">
            Email
          </label>
          <input
            id="email"
            type="text"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder={isStaff ? 'admin@estfbs.ma' : 'youssef@est.ma'}
            required
            autoFocus
            className="w-full rounded-lg bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="passcode" className="block text-sm text-white/80">
            {isStaff ? 'Passcode' : 'Code Apogée'}
          </label>
          <div className="relative">
            <input
              id="passcode"
              type={showPassword ? 'text' : 'password'}
              value={isStaff ? password : codeApogee}
              onChange={(e) =>
                isStaff ? onPasswordChange(e.target.value) : onCodeApogeeChange(e.target.value)
              }
              placeholder={isStaff ? '••••••••' : 'APO001'}
              required
              autoComplete={isStaff ? 'current-password' : 'off'}
              className="w-full rounded-lg bg-white px-4 py-2.5 pr-11 text-sm text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-surface-400 hover:text-surface-600 transition-colors"
              tabIndex={-1}
              aria-label={showPassword ? 'Masquer le code' : 'Afficher le code'}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => onRememberMeChange(e.target.checked)}
            className="w-4 h-4 rounded border-white/30 bg-white accent-blue-500"
          />
          
          <span className="text-sm text-white/70">remember me</span>
        </label>

        {error && (
          <div className="px-4 py-3 rounded-lg bg-red-500/20 border border-red-400/40 text-sm text-red-200">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-400 hover:from-blue-600 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-[#5c6370] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Connexion...' : 'Login'}
        </button>
      </form>
    </div>
  )
}

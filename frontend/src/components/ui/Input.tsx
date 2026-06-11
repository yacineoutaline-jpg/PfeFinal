import { useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import { Eye, EyeOff } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  suffix?: string
}

export function Input({ label, error, className = '', id, type = 'text', suffix, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s/g, '-')
  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === 'password'
  const currentType = isPassword ? (showPassword ? 'text' : 'password') : type

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-surface-700">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          type={currentType}
          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 ${
            error ? 'border-red-300 bg-red-50' : 'border-surface-200 bg-white hover:border-surface-300'
          } ${isPassword ? 'pr-11' : ''} ${suffix ? 'pr-28' : ''} ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-surface-400 hover:text-surface-600 transition-colors focus:outline-none"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
        {suffix && (
          <span className="absolute inset-y-[1px] right-[1px] flex items-center px-3 text-sm text-surface-500 bg-surface-50 border-l border-surface-200 rounded-r-lg select-none font-medium">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}

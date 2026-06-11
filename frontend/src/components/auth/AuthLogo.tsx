import { useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { BRANDING } from '../../config/branding'

interface AuthLogoProps {
  className?: string
  iconClassName?: string
}

export function AuthLogo({ className = 'w-full h-full object-contain', iconClassName = 'w-16 h-16 text-white' }: AuthLogoProps) {
  const [logoError, setLogoError] = useState(false)

  if (logoError) {
    return <GraduationCap className={iconClassName} />
  }

  return (
    <img
      src={BRANDING.logoSrc}
      alt={BRANDING.logoAlt}
      className={className}
      onError={() => setLogoError(true)}
    />
  )
}

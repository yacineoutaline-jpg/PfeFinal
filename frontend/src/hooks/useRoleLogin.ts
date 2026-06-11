import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginStaff, loginEtudiant } from '../api/auth'
import { getErrorMessage } from '../api/client'
import { useAuth } from '../context/AuthContext'
import { ROLE_HOME_ROUTES } from '../utils/routes'
import type { LoginRole } from '../pages/auth/types'

const REMEMBER_KEY = 'auth_remember_email'

export function useRoleLogin(role: LoginRole) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [codeApogee, setCodeApogee] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const saved = localStorage.getItem(REMEMBER_KEY)
    if (saved) {
      setEmail(saved)
      setRememberMe(true)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (role === 'staff') {
        const fullEmail = email.includes('@') ? email : `${email}@estfbs.ma`
        const data = await loginStaff(fullEmail, password)
        login({ token: data.token, role: data.role, user: data.user })
        if (rememberMe) {
          localStorage.setItem(REMEMBER_KEY, fullEmail)
        } else {
          localStorage.removeItem(REMEMBER_KEY)
        }
        navigate(ROLE_HOME_ROUTES[data.role], { replace: true })
      } else {
        const fullEmail = email.includes('@') ? email : `${email}@est.ma`
        const data = await loginEtudiant(fullEmail, codeApogee)
        login({
          token: data.token,
          role: data.role,
          user: data.user,
          etudiant: data.etudiant,
        })
        if (rememberMe) {
          localStorage.setItem(REMEMBER_KEY, fullEmail)
        } else {
          localStorage.removeItem(REMEMBER_KEY)
        }
        navigate(ROLE_HOME_ROUTES.etudiant, { replace: true })
      }
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return {
    email,
    password,
    codeApogee,
    rememberMe,
    error,
    loading,
    setEmail,
    setPassword,
    setCodeApogee,
    setRememberMe,
    handleSubmit,
  }
}

import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROLE_HOME_ROUTES } from '../../utils/routes'
import { LoginPageLayout } from '../../components/auth/LoginPageLayout'
import { AuthLoginForm } from '../../components/auth/AuthLoginForm'
import { useRoleLogin } from '../../hooks/useRoleLogin'

export function EtudiantLoginPage() {
  const { isAuthenticated, auth } = useAuth()
  const login = useRoleLogin('etudiant')

  if (isAuthenticated && auth) {
    return <Navigate to={ROLE_HOME_ROUTES[auth.role]} replace />
  }

  return (
    <LoginPageLayout>
      <AuthLoginForm
        role="etudiant"
        email={login.email}
        password={login.password}
        codeApogee={login.codeApogee}
        rememberMe={login.rememberMe}
        error={login.error}
        loading={login.loading}
        onEmailChange={login.setEmail}
        onPasswordChange={login.setPassword}
        onCodeApogeeChange={login.setCodeApogee}
        onRememberMeChange={login.setRememberMe}
        onSubmit={login.handleSubmit}
      />
    </LoginPageLayout>
  )
}

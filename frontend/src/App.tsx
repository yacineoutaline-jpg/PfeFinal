import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { ROLE_HOME_ROUTES } from './utils/routes'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { WelcomePage } from './pages/auth/WelcomePage'
import { StaffLoginPage } from './pages/auth/StaffLoginPage'
import { EtudiantLoginPage } from './pages/auth/EtudiantLoginPage'
import { AccueilPage as EtudiantAccueilPage } from './pages/etudiant/AccueilPage'
import { SuiviPage as EtudiantSuiviPage } from './pages/etudiant/SuiviPage'
import { HistoriquePage as EtudiantHistoriquePage } from './pages/etudiant/HistoriquePage'
import { DashboardPage as EmployeDashboard } from './pages/employe/DashboardPage'
import { EtudiantsPage } from './pages/employe/EtudiantsPage'
import { DiplomesPage } from './pages/employe/DiplomesPage'
import { SuiviPage as EmployeSuiviPage } from './pages/employe/SuiviPage'
import { HistoriquePage as EmployeHistoriquePage } from './pages/employe/HistoriquePage'
import { AdminDashboardPage } from './pages/admin/DashboardPage'
import { UsersPage } from './pages/admin/UsersPage'

function RootRedirect() {
  const { isAuthenticated, auth } = useAuth()
  if (!isAuthenticated || !auth) return <Navigate to="/login" replace />
  return <Navigate to={ROLE_HOME_ROUTES[auth.role]} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<WelcomePage />} />
          <Route path="/login/staff" element={<StaffLoginPage />} />
          <Route path="/login/etudiant" element={<EtudiantLoginPage />} />
          <Route path="/" element={<RootRedirect />} />

          <Route element={<ProtectedRoute role="etudiant"><DashboardLayout /></ProtectedRoute>}>
            <Route path="/etudiant" element={<EtudiantAccueilPage />} />
            <Route path="/etudiant/suivi" element={<EtudiantSuiviPage />} />
            <Route path="/etudiant/historique" element={<EtudiantHistoriquePage />} />
          </Route>

          <Route element={<ProtectedRoute role="employe_scolarite"><DashboardLayout /></ProtectedRoute>}>
            <Route path="/employe" element={<EmployeDashboard />} />
            <Route path="/employe/etudiants" element={<EtudiantsPage />} />
            <Route path="/employe/diplomes" element={<DiplomesPage />} />
            <Route path="/employe/suivi" element={<EmployeSuiviPage />} />
            <Route path="/employe/historique" element={<EmployeHistoriquePage />} />
          </Route>

          <Route element={<ProtectedRoute role="administrateur"><DashboardLayout /></ProtectedRoute>}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/users" element={<UsersPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

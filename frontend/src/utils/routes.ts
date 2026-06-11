import type { Role } from '../types'

export const ROLE_HOME_ROUTES: Record<Role, string> = {
  etudiant: '/etudiant',
  employe_scolarite: '/employe',
  administrateur: '/admin',
}

import { api } from './client'
import type {
  LoginEtudiantApiResponse,
  LoginEtudiantResponse,
  LoginStaffResponse,
} from '../types'

export async function loginStaff(email: string, password: string) {
  const { data } = await api.post<LoginStaffResponse>('/login', { email, password })
  return data
}

function mapEtudiantLoginResponse(data: LoginEtudiantApiResponse): LoginEtudiantResponse {
  return {
    token: data.token,
    role: data.role,
    user: data.user,
    etudiant: {
      id_etudiant: data.etudiant.id,
      nom: data.etudiant.nom,
      prenom: data.etudiant.prenom,
      code_apogee: data.etudiant.code_apogee,
      filiere: data.etudiant.filiere,
    },
  }
}

export async function loginEtudiant(email: string, code_apogee: string) {
  const { data } = await api.post<LoginEtudiantApiResponse>('/login-etudiant', {
    email,
    code_apogee,
  })
  return mapEtudiantLoginResponse(data)
}

export async function logout() {
  const { data } = await api.post<{ message: string }>('/logout')
  return data
}

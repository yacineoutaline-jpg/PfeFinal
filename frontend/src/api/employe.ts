import { api } from './client'
import type {
  Diplome,
  EtatSuivi,
  Etudiant,
  Filiere,
  HistoriqueDiplome,
  Mention,
  Niveau,
  SuiviDiplome,
} from '../types'

export async function getFilieres() {
  const { data } = await api.get<Filiere[]>('/employe/filieres')
  return data
}

export async function getEtudiants(params?: { search?: string; id_filiere?: number }) {
  const { data } = await api.get<Record<string, Etudiant[]>>('/employe/etudiants', { params })
  return data
}

export async function getEtudiantsSansDiplome(params?: { id_filiere?: number }) {
  const { data } = await api.get<Etudiant[]>('/employe/etudiants-sans-diplome', { params })
  return data
}

export async function getEtudiant(id: number) {
  const { data } = await api.get<Etudiant>(`/employe/etudiants/${id}`)
  return data
}

export async function createEtudiant(payload: {
  nom: string
  prenom: string
  code_apogee: string
  id_filiere: number
  email: string
}) {
  const { data } = await api.post<{ message: string; etudiant: Etudiant }>('/employe/etudiants', payload)
  return data
}

export async function updateEtudiant(
  id: number,
  payload: { nom: string; prenom: string; id_filiere: number; email: string }
) {
  const { data } = await api.put<{ message: string; etudiant: Etudiant }>(`/employe/etudiants/${id}`, payload)
  return data
}

export async function getDiplomes(params?: { id_filiere?: number; niveau?: Niveau }) {
  const { data } = await api.get<Record<string, Diplome[]>>('/employe/diplomes', { params })
  return data
}

export async function createDiplome(payload: {
  nom_diplome: string
  specialite: string
  niveau: Niveau
  id_etudiant: number
}) {
  const { data } = await api.post<{ message: string; diplome: Diplome }>('/employe/diplomes', payload)
  return data
}

export async function updateDiplome(
  id: number,
  payload: { nom_diplome: string; specialite: string; niveau: Niveau }
) {
  const { data } = await api.put<{ message: string; diplome: Diplome }>(`/employe/diplomes/${id}`, payload)
  return data
}

export async function getSuiviList(params?: { etat?: EtatSuivi; id_filiere?: number }) {
  const { data } = await api.get<SuiviDiplome[]>('/employe/suivi', { params })
  return data
}

export async function marquerPret(id: number, mention: Mention) {
  const { data } = await api.patch<{ message: string; suivi: SuiviDiplome }>(`/employe/suivi/${id}/pret`, {
    mention,
  })
  return data
}

export async function marquerRetire(id: number) {
  const { data } = await api.patch<{ message: string; suivi: SuiviDiplome }>(`/employe/suivi/${id}/retire`)
  return data
}

export async function getHistoriqueList(params?: { id_filiere?: number }) {
  const { data } = await api.get<HistoriqueDiplome[]>('/employe/historique', { params })
  return data
}

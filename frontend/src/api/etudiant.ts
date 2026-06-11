import { api } from './client'
import type { HistoriqueEtudiantResponse, SuiviEtudiantResponse } from '../types'

export async function getSuivi() {
  const { data } = await api.get<SuiviEtudiantResponse>('/etudiant/suivi')
  return data
}

export async function getHistorique() {
  const { data } = await api.get<HistoriqueEtudiantResponse>('/etudiant/historique')
  return data
}

export type Role = 'etudiant' | 'employe_scolarite' | 'administrateur'
export type EtatSuivi = 'en_cours' | 'pret' | 'retire'
export type Niveau = 'DUT' | 'Licence'
export type Mention = 'Passable' | 'Assez Bien' | 'Bien' | 'Très Bien'

export interface User {
  id: number
  name: string
  email?: string
  role?: Role
}

/** Profil étudiant renvoyé par POST /login-etudiant */
export interface EtudiantProfile {
  id_etudiant: number
  nom: string
  prenom: string
  code_apogee: string
  filiere?: string
}

export interface Etudiant {
  id_etudiant: number
  nom: string
  prenom: string
  code_apogee: string
  cne?: string
  id_filiere: number
  user_id?: number
  user?: User
  filiere?: Filiere
  diplome?: Diplome
}

export interface Filiere {
  id_filiere: number
  nom_filiere: string
}

export interface Diplome {
  id_diplome: number
  nom_diplome: string
  specialite: string
  niveau: Niveau
  id_etudiant: number
  etudiant?: Etudiant
  suivi?: SuiviDiplome
  historique?: HistoriqueDiplome
}

export interface SuiviDiplome {
  id_suivi: number
  etat: EtatSuivi
  date_creation: string | null
  date_prete: string | null
  date_retiree: string | null
  id_diplome: number
  id_historique?: number | null
  diplome?: Diplome
  historique?: HistoriqueDiplome | null
}

export interface HistoriqueDiplome {
  id_historique?: number
  mention: Mention | null
  date_retiree: string | null
  id_diplome?: number
  diplome?: Diplome
}

export interface AuthState {
  token: string
  role: Role
  user: User
  etudiant?: EtudiantProfile
}

export interface LoginStaffResponse {
  token: string
  role: Role
  user: User
}

/** Réponse brute de l'API — le champ `id` correspond à `id_etudiant` */
export interface LoginEtudiantApiResponse {
  token: string
  role: 'etudiant'
  user: Pick<User, 'id' | 'name'>
  etudiant: {
    id: number
    nom: string
    prenom: string
    code_apogee: string
    filiere: string
  }
}

export interface LoginEtudiantResponse {
  token: string
  role: 'etudiant'
  user: User
  etudiant: EtudiantProfile
}

export interface SuiviEtudiantResponse {
  diplome: string
  specialite: string
  niveau: string
  etat: EtatSuivi
  date_creation: string | null
  date_prete: string | null
  date_retiree: string | null
  message: string
}

export interface HistoriqueEtudiantResponse {
  diplome?: string
  specialite?: string
  niveau?: string
  mention?: Mention
  date_retiree?: string | null
  message?: string
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}

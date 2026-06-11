import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { getSuivi } from '../../api/etudiant'
import { useAuth } from '../../context/AuthContext'
import { BRANDING } from '../../config/branding'
import { Header } from '../../components/layout/Header'
import { AcademicSection, InfoTable } from '../../components/etudiant/AcademicSection'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import type { SuiviEtudiantResponse } from '../../types'

const STATUS_LABELS: Record<string, string> = {
  en_cours: 'En cours de traitement',
  pret: 'Prêt au retrait',
  retire: 'Diplôme retiré',
}

export function AccueilPage() {
  const { auth } = useAuth()
  const [suivi, setSuivi] = useState<SuiviEtudiantResponse | null>(null)
  const [loading, setLoading] = useState(true)

  const etudiant = auth?.etudiant
  const nomComplet = etudiant
    ? `${etudiant.prenom} ${etudiant.nom}`
    : auth?.user.name || 'Étudiant'

  useEffect(() => {
    getSuivi()
      .then(setSuivi)
      .catch(() => setSuivi(null))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <Header title="Accueil" subtitle="Portail étudiant — Suivi des diplômes" />

      <div className="p-8 max-w-4xl mx-auto space-y-6 animate-fade-in">
        <p className="text-sm text-surface-500 border-b border-surface-200 pb-4">
          {BRANDING.welcomeSubtitle}
        </p>

        <AcademicSection title="Bienvenue" description="Informations de votre compte étudiant">
          <p className="text-surface-700 mb-5">
            Bonjour <span className="font-semibold text-surface-900">{nomComplet}</span>,
            bienvenue sur votre espace personnel de suivi des diplômes.
          </p>
          <InfoTable
            rows={[
              { label: 'Filière', value: etudiant?.filiere || 'Non renseignée' },
              { label: 'Code Apogée', value: etudiant?.code_apogee || '—' },
            ]}
          />
        </AcademicSection>

        {loading ? (
          <LoadingSpinner />
        ) : suivi ? (
          <AcademicSection title="État de votre dossier" description="Résumé du suivi en cours">
            <InfoTable
              rows={[
                { label: 'Diplôme', value: suivi.diplome },
                { label: 'Spécialité', value: suivi.specialite },
                { label: 'Niveau', value: suivi.niveau },
                { label: 'Statut', value: STATUS_LABELS[suivi.etat] },
              ]}
            />
            <div className="mt-4 pt-4 border-t border-surface-100">
              <Link
                to="/etudiant/suivi"
                className="inline-flex items-center gap-1 text-sm font-medium text-surface-700 hover:text-surface-900"
              >
                Consulter le suivi détaillé
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </AcademicSection>
        ) : null}
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { getHistorique } from '../../api/etudiant'
import { getErrorMessage } from '../../api/client'
import { Header } from '../../components/layout/Header'
import { AcademicSection, InfoTable } from '../../components/etudiant/AcademicSection'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { formatDate } from '../../utils/format'
import type { HistoriqueEtudiantResponse } from '../../types'

export function HistoriquePage() {
  const [historique, setHistorique] = useState<HistoriqueEtudiantResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getHistorique()
      .then(setHistorique)
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  const hasFullData = historique?.diplome && historique?.mention
  const emptyMessage =
    error ||
    historique?.message ||
    'Votre historique sera disponible une fois votre diplôme retiré.'

  return (
    <div>
      <Header
        title="Historique"
        subtitle="Résultats et informations de retrait"
      />

      <div className="p-8 max-w-4xl mx-auto space-y-6">
        <p className="text-sm text-surface-600 border-b border-surface-200 pb-4">
          Cette page récapitule les informations officielles relatives à votre diplôme
          après son retrait au service de scolarité.
        </p>

        {loading && <LoadingSpinner />}

        {!loading && !hasFullData && (
          <AcademicSection title="Historique non disponible" description="Aucune donnée à afficher">
            <p className="text-sm text-surface-600 leading-relaxed">{emptyMessage}</p>
          </AcademicSection>
        )}

        {!loading && hasFullData && historique && (
          <div className="space-y-6 animate-fade-in">
            <AcademicSection title="Informations du diplôme" description="Détails de votre formation">
              <InfoTable
                rows={[
                  { label: 'Intitulé du diplôme', value: historique.diplome! },
                  { label: 'Spécialité', value: historique.specialite || '—' },
                  { label: 'Niveau', value: historique.niveau || '—' },
                ]}
              />
            </AcademicSection>

            <AcademicSection title="Résultats académiques" description="Mention et date de retrait">
              <InfoTable
                rows={[
                  { label: 'Mention obtenue', value: historique.mention! },
                  { label: 'Date de retrait', value: formatDate(historique.date_retiree) },
                ]}
              />
            </AcademicSection>
          </div>
        )}
      </div>
    </div>
  )
}

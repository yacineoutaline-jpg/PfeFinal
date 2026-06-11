import { useEffect, useState } from 'react'
import { getSuivi } from '../../api/etudiant'
import { Header } from '../../components/layout/Header'
import { AcademicSection, InfoTable } from '../../components/etudiant/AcademicSection'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { DiplomeProgress } from '../../components/etudiant/DiplomeProgress'
import type { SuiviEtudiantResponse } from '../../types'

const STATUS_LABELS: Record<string, string> = {
  en_cours: 'En cours de traitement',
  pret: 'Prêt au retrait',
  retire: 'Diplôme retiré',
}

export function SuiviPage() {
  const [suivi, setSuivi] = useState<SuiviEtudiantResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [hasSuivi, setHasSuivi] = useState(false)

  useEffect(() => {
    getSuivi()
      .then((data) => {
        setSuivi(data)
        setHasSuivi(true)
      })
      .catch(() => {
        setSuivi(null)
        setHasSuivi(false)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <Header
        title="Suivi de diplôme"
        subtitle="État d'avancement de votre dossier"
      />

      <div className="p-8 max-w-4xl mx-auto space-y-6">
        <p className="text-sm text-surface-600 border-b border-surface-200 pb-4">
          Cette page présente les informations relatives à votre diplôme et l&apos;avancement
          de son traitement par le service de scolarité.
        </p>

        {loading && <LoadingSpinner />}

        {!loading && !hasSuivi && (
          <AcademicSection title="Aucun dossier" description="Suivi non disponible">
            <p className="text-sm text-surface-600">
              Aucun diplôme n&apos;est actuellement associé à votre compte. Pour toute question,
              veuillez contacter le service de scolarité.
            </p>
          </AcademicSection>
        )}

        {!loading && hasSuivi && suivi && (
          <div className="space-y-6 animate-fade-in">
            <AcademicSection title="Informations du diplôme" description="Détails de votre dossier">
              <InfoTable
                rows={[
                  { label: 'Intitulé du diplôme', value: suivi.diplome },
                  { label: 'Spécialité', value: suivi.specialite },
                  { label: 'Niveau', value: suivi.niveau },
                  { label: 'Statut actuel', value: STATUS_LABELS[suivi.etat] },
                ]}
              />
            </AcademicSection>

            <AcademicSection
              title="Progression du dossier"
              description="Étapes de traitement — seules les étapes atteintes sont affichées"
            >
              <DiplomeProgress suivi={suivi} />
            </AcademicSection>
          </div>
        )}
      </div>
    </div>
  )
}

import { formatDate } from '../../utils/format'
import type { EtatSuivi, SuiviEtudiantResponse } from '../../types'

interface StepConfig {
  key: EtatSuivi
  label: string
  description: string
  dateKey: 'date_creation' | 'date_prete' | 'date_retiree'
  dateLabel: string
}

const STEPS: StepConfig[] = [
  {
    key: 'en_cours',
    label: 'En cours de traitement',
    description:
      'Votre dossier est en cours de préparation par le service de scolarité. Vous serez informé lorsque votre diplôme sera disponible.',
    dateKey: 'date_creation',
    dateLabel: 'Date de création du dossier',
  },
  {
    key: 'pret',
    label: 'Prêt au retrait',
    description:
      'Votre diplôme est prêt à être retiré. Veuillez vous présenter au service de scolarité muni de votre CNE.',
    dateKey: 'date_prete',
    dateLabel: 'Date de mise à disposition',
  },
  {
    key: 'retire',
    label: 'Diplôme retiré',
    description:
      'Votre diplôme a été retiré avec succès. Vous pouvez consulter votre historique pour plus de détails.',
    dateKey: 'date_retiree',
    dateLabel: 'Date de retrait',
  },
]

const STATE_ORDER: EtatSuivi[] = ['en_cours', 'pret', 'retire']

function getVisibleSteps(etat: EtatSuivi): StepConfig[] {
  const currentIndex = STATE_ORDER.indexOf(etat)
  return STEPS.slice(0, currentIndex + 1)
}

interface DiplomeProgressProps {
  suivi: SuiviEtudiantResponse
}

export function DiplomeProgress({ suivi }: DiplomeProgressProps) {
  const visibleSteps = getVisibleSteps(suivi.etat)
  const currentIndex = visibleSteps.length - 1

  return (
    <ol className="space-y-0">
      {visibleSteps.map((step, index) => {
        const isCurrent = index === currentIndex
        const isPast = index < currentIndex
        const date = suivi[step.dateKey]
        const stepNumber = index + 1

        return (
          <li key={step.key} className="relative flex gap-5">
            {index < visibleSteps.length - 1 && (
              <div className="absolute left-[15px] top-10 bottom-0 w-px bg-surface-200" aria-hidden />
            )}

            <div
              className={`relative z-10 flex-shrink-0 w-8 h-8 rounded flex items-center justify-center text-sm font-semibold border ${
                isCurrent
                  ? 'bg-surface-800 border-surface-800 text-white'
                  : isPast
                    ? 'bg-surface-100 border-surface-300 text-surface-700'
                    : 'bg-white border-surface-200 text-surface-400'
              }`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              {stepNumber}
            </div>

            <div className={`flex-1 pb-8 min-w-0 ${isPast ? 'opacity-75' : ''}`}>
              <div className={`rounded-lg border p-4 ${isCurrent ? 'border-surface-300 bg-surface-50' : 'border-surface-100'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h4 className="text-sm font-semibold text-surface-900">{step.label}</h4>
                  {isCurrent && (
                    <span className="text-xs font-medium text-surface-600 uppercase tracking-wide">
                      Étape en cours
                    </span>
                  )}
                </div>

                {isCurrent && (
                  <p className="text-sm text-surface-600 leading-relaxed mb-4 border-l-2 border-surface-300 pl-3">
                    {step.description}
                  </p>
                )}

                <p className="text-sm">
                  <span className="text-surface-500">{step.dateLabel} : </span>
                  <span className="font-medium text-surface-900">{formatDate(date)}</span>
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

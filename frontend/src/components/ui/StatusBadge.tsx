import type { EtatSuivi } from '../../types'

const config: Record<EtatSuivi, { label: string; className: string }> = {
  en_cours: {
    label: 'En cours',
    className: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  },
  pret: {
    label: 'Prêt',
    className: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  },
  retire: {
    label: 'Retiré',
    className: 'bg-brand-50 text-brand-700 ring-brand-600/20',
  },
}

export function StatusBadge({ etat }: { etat: EtatSuivi }) {
  const { label, className } = config[etat]
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${className}`}>
      {label}
    </span>
  )
}

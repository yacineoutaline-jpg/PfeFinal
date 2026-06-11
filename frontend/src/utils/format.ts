export function formatDate(date: string | null | undefined): string {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function flattenGrouped<T>(grouped: Record<string, T[]>): T[] {
  return Object.values(grouped).flat()
}

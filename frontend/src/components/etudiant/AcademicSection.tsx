import type { ReactNode } from 'react'

interface AcademicSectionProps {
  title: string
  description?: string
  children: ReactNode
}

export function AcademicSection({ title, description, children }: AcademicSectionProps) {
  return (
    <section className="bg-white border border-surface-200 rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-surface-200 bg-surface-50">
        <h2 className="text-base font-semibold text-surface-900">{title}</h2>
        {description && (
          <p className="text-sm text-surface-500 mt-0.5">{description}</p>
        )}
      </div>
      <div className="px-6 py-5">{children}</div>
    </section>
  )
}

interface InfoTableProps {
  rows: { label: string; value: string }[]
}

export function InfoTable({ rows }: InfoTableProps) {
  return (
    <dl className="divide-y divide-surface-100">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3 first:pt-0 last:pb-0">
          <dt className="text-sm font-medium text-surface-600 sm:col-span-1">{row.label}</dt>
          <dd className="text-sm text-surface-900 sm:col-span-2">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

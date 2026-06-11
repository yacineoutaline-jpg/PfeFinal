import { useCallback, useEffect, useState } from 'react'
import { History } from 'lucide-react'
import { getHistoriqueList, getFilieres } from '../../api/employe'
import { Header } from '../../components/layout/Header'
import { Card, CardHeader } from '../../components/ui/Card'
import { Select } from '../../components/ui/Select'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDate } from '../../utils/format'
import type { Filiere, HistoriqueDiplome } from '../../types'

export function HistoriquePage() {
  const [historique, setHistorique] = useState<HistoriqueDiplome[]>([])
  const [filieres, setFilieres] = useState<Filiere[]>([])
  const [filterFiliere, setFilterFiliere] = useState('')
  const [loading, setLoading] = useState(true)

  const load = useCallback(() => {
    setLoading(true)
    const params: { id_filiere?: number } = {}
    if (filterFiliere) params.id_filiere = Number(filterFiliere)
    getHistoriqueList(params)
      .then(setHistorique)
      .finally(() => setLoading(false))
  }, [filterFiliere])

  useEffect(() => {
    getFilieres().then(setFilieres)
  }, [])

  useEffect(() => { load() }, [load])

  const filiereOptions = filieres.map((f) => ({ value: f.id_filiere, label: f.nom_filiere }))

  return (
    <div>
      <Header title="Historique des Diplômes" subtitle="Consultez l'historique des diplômes retirés" />
      <div className="p-8">
        <Card>
          <CardHeader title="Historique complet" description={`${historique.length} enregistrement(s)`} />

          <div className="mb-6 sm:w-64">
            <Select
              options={filiereOptions}
              placeholder="Toutes les filières"
              value={filterFiliere}
              onChange={(e) => setFilterFiliere(e.target.value)}
            />
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : historique.length === 0 ? (
            <EmptyState icon={<History className="w-7 h-7" />} title="Aucun historique trouvé" />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-surface-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface-50">
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Étudiant</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Diplôme</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Filière</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Mention</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Date retrait</th>
                  </tr>
                </thead>
                <tbody>
                  {historique.map((h) => (
                    <tr key={h.id_historique} className="border-t border-surface-50 hover:bg-surface-50">
                      <td className="py-3 px-4 font-medium">
                        {h.diplome?.etudiant?.prenom} {h.diplome?.etudiant?.nom}
                      </td>
                      <td className="py-3 px-4">{h.diplome?.nom_diplome}</td>
                      <td className="py-3 px-4 text-surface-600">
                        {h.diplome?.etudiant?.filiere?.nom_filiere}
                      </td>
                      <td className="py-3 px-4">
                        {h.mention && (
                          <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-medium">
                            {h.mention}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-surface-600">{formatDate(h.date_retiree)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

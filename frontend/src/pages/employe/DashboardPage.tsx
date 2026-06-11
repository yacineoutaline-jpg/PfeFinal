import { useEffect, useState } from 'react'
import { Clock, CheckCircle, Package } from 'lucide-react'
import { getSuiviList } from '../../api/employe'
import { Header } from '../../components/layout/Header'
import { StatCard } from '../../components/ui/StatCard'
import { Card, CardHeader } from '../../components/ui/Card'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import type { SuiviDiplome } from '../../types'

export function DashboardPage() {
  const [suivi, setSuivi] = useState<SuiviDiplome[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSuiviList()
      .then(setSuivi)
      .finally(() => setLoading(false))
  }, [])

  const enCours = suivi.filter((s) => s.etat === 'en_cours').length
  const pret = suivi.filter((s) => s.etat === 'pret').length
  const retire = suivi.filter((s) => s.etat === 'retire').length
  const recent = suivi.slice(0, 5)

  return (
    <div>
      <Header title="Tableau de bord" subtitle="Vue d'ensemble du suivi des diplômes" />
      <div className="p-8">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <StatCard title="En cours" value={enCours} icon={<Clock className="w-5 h-5" />} color="amber" />
              <StatCard title="Prêts" value={pret} icon={<CheckCircle className="w-5 h-5" />} color="emerald" />
              <StatCard title="Retirés" value={retire} icon={<Package className="w-5 h-5" />} color="blue" />
            </div>

            <Card>
              <CardHeader title="Derniers suivis" description="Les 5 derniers dossiers de diplômes" />
              {recent.length === 0 ? (
                <p className="text-sm text-surface-500 text-center py-8">Aucun suivi enregistré</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-surface-100">
                        <th className="text-left py-3 px-4 font-medium text-surface-500">Étudiant</th>
                        <th className="text-left py-3 px-4 font-medium text-surface-500">Diplôme</th>
                        <th className="text-left py-3 px-4 font-medium text-surface-500">Filière</th>
                        <th className="text-left py-3 px-4 font-medium text-surface-500">État</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recent.map((s) => (
                        <tr key={s.id_suivi} className="border-b border-surface-50 hover:bg-surface-50">
                          <td className="py-3 px-4 font-medium">
                            {s.diplome?.etudiant?.prenom} {s.diplome?.etudiant?.nom}
                          </td>
                          <td className="py-3 px-4 text-surface-600">{s.diplome?.nom_diplome}</td>
                          <td className="py-3 px-4 text-surface-600">
                            {s.diplome?.etudiant?.filiere?.nom_filiere}
                          </td>
                          <td className="py-3 px-4"><StatusBadge etat={s.etat} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

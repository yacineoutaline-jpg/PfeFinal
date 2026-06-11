import { useEffect, useState } from 'react'
import { UserCog, Shield, Users } from 'lucide-react'
import { getUsers } from '../../api/admin'
import { Header } from '../../components/layout/Header'
import { StatCard } from '../../components/ui/StatCard'
import { Card, CardHeader } from '../../components/ui/Card'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import type { User } from '../../types'

export function AdminDashboardPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .finally(() => setLoading(false))
  }, [])

  const admins = users.filter((u) => u.role === 'administrateur').length
  const employes = users.filter((u) => u.role === 'employe_scolarite').length

  return (
    <div>
      <Header title="Administration" subtitle="Gestion des comptes du personnel" />
      <div className="p-8">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <StatCard title="Total comptes" value={users.length} icon={<Users className="w-5 h-5" />} color="brand" />
              <StatCard title="Administrateurs" value={admins} icon={<Shield className="w-5 h-5" />} color="blue" />
              <StatCard title="Employés Scolarité" value={employes} icon={<UserCog className="w-5 h-5" />} color="emerald" />
            </div>

            <Card>
              <CardHeader title="Comptes récents" />
              <div className="overflow-x-auto rounded-xl border border-surface-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-surface-50">
                      <th className="text-left py-3 px-4 font-medium text-surface-500">Nom</th>
                      <th className="text-left py-3 px-4 font-medium text-surface-500">Email</th>
                      <th className="text-left py-3 px-4 font-medium text-surface-500">Rôle</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-t border-surface-50 hover:bg-surface-50">
                        <td className="py-3 px-4 font-medium">{u.name}</td>
                        <td className="py-3 px-4 text-surface-600">{u.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            u.role === 'administrateur'
                              ? 'bg-brand-50 text-brand-700'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}>
                            {u.role === 'administrateur' ? 'Administrateur' : 'Employé Scolarité'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

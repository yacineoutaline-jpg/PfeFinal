import { useCallback, useEffect, useState } from 'react'
import { Plus, Search, Pencil, Users } from 'lucide-react'
import { getEtudiants, getFilieres, createEtudiant, updateEtudiant } from '../../api/employe'
import { getErrorMessage } from '../../api/client'
import { Header } from '../../components/layout/Header'
import { Card, CardHeader } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Modal } from '../../components/ui/Modal'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { EmptyState } from '../../components/ui/EmptyState'
import { Toast } from '../../components/ui/Toast'
import type { Etudiant, Filiere } from '../../types'

interface FormData {
  nom: string
  prenom: string
  code_apogee: string
  id_filiere: string
  email: string
}

const emptyForm: FormData = { nom: '', prenom: '', code_apogee: '', id_filiere: '', email: '' }

export function EtudiantsPage() {
  const [grouped, setGrouped] = useState<Record<string, Etudiant[]>>({})
  const [filieres, setFilieres] = useState<Filiere[]>([])
  const [search, setSearch] = useState('')
  const [filterFiliere, setFilterFiliere] = useState('')
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Etudiant | null>(null)
  const [form, setForm] = useState<FormData>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const load = useCallback(() => {
    setLoading(true)
    const params: { search?: string; id_filiere?: number } = {}
    if (search) params.search = search
    if (filterFiliere) params.id_filiere = Number(filterFiliere)
    getEtudiants(params)
      .then(setGrouped)
      .finally(() => setLoading(false))
  }, [search, filterFiliere])

  useEffect(() => {
    getFilieres().then(setFilieres)
  }, [])

  useEffect(() => {
    const timer = setTimeout(load, 300)
    return () => clearTimeout(timer)
  }, [load])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEdit = (etudiant: Etudiant) => {
    setEditing(etudiant)
    setForm({
      nom: etudiant.nom,
      prenom: etudiant.prenom,
      code_apogee: etudiant.code_apogee,
      id_filiere: String(etudiant.id_filiere),
      email: etudiant.user?.email || '',
    })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) {
        await updateEtudiant(editing.id_etudiant, {
          nom: form.nom,
          prenom: form.prenom,
          id_filiere: Number(form.id_filiere),
          email: form.email,
        })
        setToast({ message: 'Étudiant modifié avec succès', type: 'success' })
      } else {
        await createEtudiant({
          nom: form.nom,
          prenom: form.prenom,
          code_apogee: form.code_apogee,
          id_filiere: Number(form.id_filiere),
          email: form.email,
        })
        setToast({ message: 'Étudiant ajouté avec succès', type: 'success' })
      }
      setModalOpen(false)
      load()
    } catch (err) {
      setToast({ message: getErrorMessage(err), type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const filiereOptions = filieres.map((f) => ({ value: f.id_filiere, label: f.nom_filiere }))
  const totalCount = Object.values(grouped).flat().length

  return (
    <div>
      <Header title="Gestion des Étudiants" subtitle={`${totalCount} étudiant(s) enregistré(s)`} />
      <div className="p-8">
        <Card>
          <CardHeader
            title="Liste des étudiants"
            description="Gérez les étudiants par filière"
            action={
              <Button onClick={openCreate} icon={<Plus className="w-4 h-4" />}>
                Ajouter Etudiant
              </Button>
            }
          />

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
              <input
                type="text"
                placeholder="Rechercher par nom"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <Select
              options={filiereOptions}
              placeholder="Toutes les filières"
              value={filterFiliere}
              onChange={(e) => setFilterFiliere(e.target.value)}
              className="sm:w-64"
            />
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : totalCount === 0 ? (
            <EmptyState
              icon={<Users className="w-7 h-7" />}
              title="Aucun étudiant"
              description="Commencez par ajouter un étudiant"
              action={<Button onClick={openCreate} icon={<Plus className="w-4 h-4" />}>Ajouter un étudiant</Button>}
            />
          ) : (
            <div className="space-y-6">
              {Object.entries(grouped).map(([filiere, etudiants]) => (
                <div key={filiere}>
                  <h3 className="text-sm font-semibold text-brand-700 mb-3 px-1">{filiere}</h3>
                  <div className="overflow-x-auto rounded-xl border border-surface-100">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-surface-50">
                          <th className="text-left py-3 px-4 font-medium text-surface-500">Nom</th>
                          <th className="text-left py-3 px-4 font-medium text-surface-500">Prénom</th>
                          <th className="text-left py-3 px-4 font-medium text-surface-500">Code Apogée</th>
                          <th className="text-left py-3 px-4 font-medium text-surface-500">Email</th>
                          <th className="text-right py-3 px-4 font-medium text-surface-500">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {etudiants.map((e) => (
                          <tr key={e.id_etudiant} className="border-t border-surface-50 hover:bg-surface-50">
                            <td className="py-3 px-4 font-medium">{e.nom}</td>
                            <td className="py-3 px-4">{e.prenom}</td>
                            <td className="py-3 px-4 font-mono text-xs">{e.code_apogee}</td>
                            <td className="py-3 px-4 text-surface-600">{e.user?.email}</td>
                            <td className="py-3 px-4 text-right">
                              <Button variant="ghost" size="sm" onClick={() => openEdit(e)} icon={<Pencil className="w-3.5 h-3.5" />}>
                                Modifier
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier l\'étudiant' : 'Nouvel étudiant'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Nom" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} required />
            <Input label="Prénom" value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} required />
          </div>
          {!editing && (
            <Input label="Code Apogée" value={form.code_apogee} onChange={(e) => setForm({ ...form, code_apogee: e.target.value })} required />
          )}
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Select
            label="Filière"
            options={filiereOptions}
            placeholder="Sélectionner une filière"
            value={form.id_filiere}
            onChange={(e) => setForm({ ...form, id_filiere: e.target.value })}
            required
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>Annuler</Button>
            <Button type="submit" loading={saving}>{editing ? 'Enregistrer' : 'Ajouter'}</Button>
          </div>
        </form>
      </Modal>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

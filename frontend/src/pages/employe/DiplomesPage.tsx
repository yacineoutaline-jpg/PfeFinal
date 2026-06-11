import { useCallback, useEffect, useState } from 'react'
import { Plus, Pencil, FileText } from 'lucide-react'
import { getDiplomes, getFilieres, getEtudiantsSansDiplome, createDiplome, updateDiplome } from '../../api/employe'
import { getErrorMessage } from '../../api/client'
import { Header } from '../../components/layout/Header'
import { Card, CardHeader } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Modal } from '../../components/ui/Modal'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { EmptyState } from '../../components/ui/EmptyState'
import { Toast } from '../../components/ui/Toast'
import type { Diplome, Etudiant, Filiere, Niveau } from '../../types'

function formatEtudiantLabel(etudiant: Etudiant): string {
  const specialite = etudiant.filiere?.nom_filiere ?? '—'
  return `${etudiant.nom} ${etudiant.prenom} (${specialite})`
}

interface FormData {
  nom_diplome: string
  specialite: string
  niveau: string
  id_etudiant: string
}

const emptyForm: FormData = { nom_diplome: '', specialite: '', niveau: '', id_etudiant: '' }
const niveauOptions = [
  { value: 'DUT', label: 'DUT' },
  { value: 'Licence', label: 'Licence' },
]

export function DiplomesPage() {
  const [grouped, setGrouped] = useState<Record<string, Diplome[]>>({})
  const [filieres, setFilieres] = useState<Filiere[]>([])
  const [etudiants, setEtudiants] = useState<Etudiant[]>([])
  const [filterFiliere, setFilterFiliere] = useState('')
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Diplome | null>(null)
  const [form, setForm] = useState<FormData>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const load = useCallback(() => {
    setLoading(true)
    const params: { id_filiere?: number } = {}
    if (filterFiliere) params.id_filiere = Number(filterFiliere)
    getDiplomes(params)
      .then(setGrouped)
      .finally(() => setLoading(false))
  }, [filterFiliere])

  useEffect(() => {
    getFilieres().then(setFilieres)
  }, [])

  const loadEtudiantsSansDiplome = useCallback(() => {
    getEtudiantsSansDiplome().then(setEtudiants)
  }, [])

  useEffect(() => { load() }, [load])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    loadEtudiantsSansDiplome()
    setModalOpen(true)
  }

  const openEdit = (diplome: Diplome) => {
    setEditing(diplome)
    setForm({
      nom_diplome: diplome.nom_diplome,
      specialite: diplome.specialite,
      niveau: diplome.niveau,
      id_etudiant: String(diplome.id_etudiant),
    })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) {
        await updateDiplome(editing.id_diplome, {
          nom_diplome: form.nom_diplome,
          specialite: form.specialite,
          niveau: form.niveau as Niveau,
        })
        setToast({ message: 'Diplôme modifié avec succès', type: 'success' })
      } else {
        await createDiplome({
          nom_diplome: form.nom_diplome,
          specialite: form.specialite,
          niveau: form.niveau as Niveau,
          id_etudiant: Number(form.id_etudiant),
        })
        setToast({ message: 'Diplôme ajouté avec suivi automatique', type: 'success' })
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
  const etudiantOptions = etudiants.map((e) => ({
    value: e.id_etudiant,
    label: formatEtudiantLabel(e),
  }))
  const totalCount = Object.values(grouped).flat().length

  return (
    <div>
      <Header title="Gestion des Diplômes" subtitle={`${totalCount} diplôme(s) enregistré(s)`} />
      <div className="p-8">
        <Card>
          <CardHeader
            title="Liste des diplômes"
            action={
              <Button onClick={openCreate} icon={<Plus className="w-4 h-4" />}>Ajouter Diplôme</Button>
            }
          />

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <Select
              options={filiereOptions}
              placeholder="Toutes les specialités"
              value={filterFiliere}
              onChange={(e) => setFilterFiliere(e.target.value)}
              className="sm:w-64"
            />
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : totalCount === 0 ? (
            <EmptyState
              icon={<FileText className="w-7 h-7" />}
              title="Aucun diplôme"
              action={<Button onClick={openCreate} icon={<Plus className="w-4 h-4" />}>Ajouter un diplôme</Button>}
            />
          ) : (
            <div className="space-y-6">
              {Object.entries(grouped).map(([filiere, diplomes]) => (
                <div key={filiere}>
                  <h3 className="text-sm font-semibold text-brand-700 mb-3 px-1">{filiere}</h3>
                  <div className="overflow-x-auto rounded-xl border border-surface-100">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-surface-50">
                          <th className="text-left py-3 px-4 font-medium text-surface-500">Étudiant</th>
                          <th className="text-left py-3 px-4 font-medium text-surface-500">Diplôme</th>
                          <th className="text-left py-3 px-4 font-medium text-surface-500">Spécialité</th>
                          <th className="text-left py-3 px-4 font-medium text-surface-500">Niveau</th>
                          <th className="text-left py-3 px-4 font-medium text-surface-500">État</th>
                          <th className="text-right py-3 px-4 font-medium text-surface-500">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {diplomes.map((d) => (
                          <tr key={d.id_diplome} className="border-t border-surface-50 hover:bg-surface-50">
                            <td className="py-3 px-4 font-medium">
                              {d.etudiant?.prenom} {d.etudiant?.nom}
                            </td>
                            <td className="py-3 px-4">{d.nom_diplome}</td>
                            <td className="py-3 px-4 text-surface-600">{d.specialite}</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded-md bg-surface-100 text-xs font-medium">{d.niveau}</span>
                            </td>
                            <td className="py-3 px-4">
                              {d.suivi ? <StatusBadge etat={d.suivi.etat} /> : '—'}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <Button variant="ghost" size="sm" onClick={() => openEdit(d)} icon={<Pencil className="w-3.5 h-3.5" />}>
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier le diplôme' : 'Nouveau diplôme'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!editing && (
            <Select
              label="Étudiant"
              options={etudiantOptions}
              placeholder="Sélectionner un étudiant"
              value={form.id_etudiant}
              onChange={(e) => setForm({ ...form, id_etudiant: e.target.value })}
              required
            />
          )}
          <Input label="Nom du diplôme" value={form.nom_diplome} onChange={(e) => setForm({ ...form, nom_diplome: e.target.value })} required />
          <Input label="Spécialité" value={form.specialite} onChange={(e) => setForm({ ...form, specialite: e.target.value })} required />
          <Select
            label="Niveau"
            options={niveauOptions}
            placeholder="Sélectionner le niveau"
            value={form.niveau}
            onChange={(e) => setForm({ ...form, niveau: e.target.value })}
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

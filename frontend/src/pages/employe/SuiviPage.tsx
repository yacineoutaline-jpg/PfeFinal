import { useCallback, useEffect, useState } from 'react'
import { CheckCircle, Package, ClipboardList } from 'lucide-react'
import { getSuiviList, getFilieres, marquerPret, marquerRetire } from '../../api/employe'
import { getErrorMessage } from '../../api/client'
import { Header } from '../../components/layout/Header'
import { Card, CardHeader } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Select } from '../../components/ui/Select'
import { Modal } from '../../components/ui/Modal'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { EmptyState } from '../../components/ui/EmptyState'
import { Toast } from '../../components/ui/Toast'
import { formatDate } from '../../utils/format'
import type { EtatSuivi, Filiere, Mention, SuiviDiplome } from '../../types'

const etatOptions = [
  { value: 'en_cours', label: 'En cours' },
  { value: 'pret', label: 'Prêt' },
  { value: 'retire', label: 'Retiré' },
]

const mentionOptions = [
  { value: 'Passable', label: 'Passable' },
  { value: 'Assez Bien', label: 'Assez Bien' },
  { value: 'Bien', label: 'Bien' },
  { value: 'Très Bien', label: 'Très Bien' },
]

export function SuiviPage() {
  const [suivi, setSuivi] = useState<SuiviDiplome[]>([])
  const [filieres, setFilieres] = useState<Filiere[]>([])
  const [filterEtat, setFilterEtat] = useState('')
  const [filterFiliere, setFilterFiliere] = useState('')
  const [loading, setLoading] = useState(true)
  const [pretModal, setPretModal] = useState<SuiviDiplome | null>(null)
  const [mention, setMention] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const load = useCallback(() => {
    setLoading(true)
    const params: { etat?: EtatSuivi; id_filiere?: number } = {}
    if (filterEtat) params.etat = filterEtat as EtatSuivi
    if (filterFiliere) params.id_filiere = Number(filterFiliere)
    getSuiviList(params)
      .then(setSuivi)
      .finally(() => setLoading(false))
  }, [filterEtat, filterFiliere])

  useEffect(() => {
    getFilieres().then(setFilieres)
  }, [])

  useEffect(() => { load() }, [load])

  const handlePret = async () => {
    if (!pretModal || !mention) return
    setSaving(true)
    try {
      await marquerPret(pretModal.id_suivi, mention as Mention)
      setToast({ message: 'Diplôme marqué comme prêt', type: 'success' })
      setPretModal(null)
      setMention('')
      load()
    } catch (err) {
      setToast({ message: getErrorMessage(err), type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const handleRetire = async (item: SuiviDiplome) => {
    setSaving(true)
    try {
      await marquerRetire(item.id_suivi)
      setToast({ message: 'Diplôme marqué comme retiré', type: 'success' })
      load()
    } catch (err) {
      setToast({ message: getErrorMessage(err), type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const filiereOptions = filieres.map((f) => ({ value: f.id_filiere, label: f.nom_filiere }))

  return (
    <div>
      <Header title="Suivi des Diplômes" subtitle="Gérez l'état d'avancement des diplômes" />
      <div className="p-8">
        <Card>
          <CardHeader title="Tous les suivis" description={`${suivi.length} dossier(s)`} />

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <Select
              options={etatOptions}
              placeholder="Tous les états"
              value={filterEtat}
              onChange={(e) => setFilterEtat(e.target.value)}
              className="sm:w-48"
            />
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
          ) : suivi.length === 0 ? (
            <EmptyState icon={<ClipboardList className="w-7 h-7" />} title="Aucun suivi trouvé" />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-surface-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface-50">
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Étudiant</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Diplôme</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Filière</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">État</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Création</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Prêt</th>
                    <th className="text-right py-3 px-4 font-medium text-surface-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {suivi.map((s) => (
                    <tr key={s.id_suivi} className="border-t border-surface-50 hover:bg-surface-50">
                      <td className="py-3 px-4 font-medium">
                        {s.diplome?.etudiant?.prenom} {s.diplome?.etudiant?.nom}
                      </td>
                      <td className="py-3 px-4">{s.diplome?.nom_diplome}</td>
                      <td className="py-3 px-4 text-surface-600">
                        {s.diplome?.etudiant?.filiere?.nom_filiere}
                      </td>
                      <td className="py-3 px-4"><StatusBadge etat={s.etat} /></td>
                      <td className="py-3 px-4 text-surface-600">{formatDate(s.date_creation)}</td>
                      <td className="py-3 px-4 text-surface-600">{formatDate(s.date_prete)}</td>
                      <td className="py-3 px-4 text-right space-x-1">
                        {s.etat === 'en_cours' && (
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => { setPretModal(s); setMention('') }}
                            icon={<CheckCircle className="w-3.5 h-3.5" />}
                          >
                            Marquer prêt
                          </Button>
                        )}
                        {s.etat === 'pret' && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleRetire(s)}
                            loading={saving}
                            icon={<Package className="w-3.5 h-3.5" />}
                          >
                            Marquer retiré
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      <Modal open={!!pretModal} onClose={() => setPretModal(null)} title="Marquer le diplôme comme prêt" size="sm">
        <p className="text-sm text-surface-600 mb-4">
          Diplôme de <strong>{pretModal?.diplome?.etudiant?.prenom} {pretModal?.diplome?.etudiant?.nom}</strong>
        </p>
        <Select
          label="Mention"
          options={mentionOptions}
          placeholder="Sélectionner la mention"
          value={mention}
          onChange={(e) => setMention(e.target.value)}
          required
        />
        <div className="flex justify-end gap-3 mt-6">
          <Button variant="secondary" onClick={() => setPretModal(null)}>Annuler</Button>
          <Button onClick={handlePret} loading={saving} disabled={!mention}>Confirmer</Button>
        </div>
      </Modal>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

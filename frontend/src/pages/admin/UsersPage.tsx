import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, UserCog } from 'lucide-react'
import { getUsers, createUser, updateUser, deleteUser } from '../../api/admin'
import { getErrorMessage } from '../../api/client'
import { useAuth } from '../../context/AuthContext'
import { Header } from '../../components/layout/Header'
import { Card, CardHeader } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Modal } from '../../components/ui/Modal'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { EmptyState } from '../../components/ui/EmptyState'
import { Toast } from '../../components/ui/Toast'
import type { Role, User } from '../../types'

interface FormData {
  name: string
  email: string
  password: string
  role: string
}

const emptyForm: FormData = { name: '', email: '', password: '', role: '' }
const roleOptions = [
  { value: 'employe_scolarite', label: 'Employé Scolarité' },
  { value: 'administrateur', label: 'Administrateur' },
]

export function UsersPage() {
  const { auth } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<User | null>(null)
  const [form, setForm] = useState<FormData>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<User | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const load = () => {
    setLoading(true)
    getUsers()
      .then(setUsers)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEdit = (user: User) => {
    setEditing(user)
    setForm({ name: user.name, email: user.email ?? '', password: '', role: user.role || '' })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) {
        await updateUser(editing.id, {
          name: form.name,
          email: form.email,
          role: form.role as Role,
        })
        setToast({ message: 'Compte modifié avec succès', type: 'success' })
      } else {
        await createUser({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role as Role,
        })
        setToast({ message: 'Compte ajouté avec succès', type: 'success' })
      }
      setModalOpen(false)
      load()
    } catch (err) {
      setToast({ message: getErrorMessage(err), type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteConfirm) return
    setSaving(true)
    try {
      await deleteUser(deleteConfirm.id)
      setToast({ message: 'Compte supprimé avec succès', type: 'success' })
      setDeleteConfirm(null)
      load()
    } catch (err) {
      setToast({ message: getErrorMessage(err), type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <Header title="Gestion des Utilisateurs" subtitle={`${users.length} compte(s) personnel`} />
      <div className="p-8">
        <Card>
          <CardHeader
            title="Comptes du personnel"
            description="Administrateurs et employés de la scolarité"
            action={
              <Button onClick={openCreate} icon={<Plus className="w-4 h-4" />}>Ajouter</Button>
            }
          />

          {loading ? (
            <LoadingSpinner />
          ) : users.length === 0 ? (
            <EmptyState
              icon={<UserCog className="w-7 h-7" />}
              title="Aucun compte"
              action={<Button onClick={openCreate} icon={<Plus className="w-4 h-4" />}>Ajouter un compte</Button>}
            />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-surface-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface-50">
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Nom</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-surface-500">Rôle</th>
                    <th className="text-right py-3 px-4 font-medium text-surface-500">Actions</th>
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
                      <td className="py-3 px-4 text-right space-x-1">
                        <Button variant="ghost" size="sm" onClick={() => openEdit(u)} icon={<Pencil className="w-3.5 h-3.5" />}>
                          Modifier
                        </Button>
                        {u.id !== auth?.user.id && (
                          <Button variant="ghost" size="sm" onClick={() => setDeleteConfirm(u)} icon={<Trash2 className="w-3.5 h-3.5 text-red-500" />}>
                            Supprimer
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier le compte' : 'Nouveau compte'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nom complet" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          {!editing && (
            <Input label="Mot de passe" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
          )}
          <Select
            label="Rôle"
            options={roleOptions}
            placeholder="Sélectionner un rôle"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            required
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>Annuler</Button>
            <Button type="submit" loading={saving}>{editing ? 'Enregistrer' : 'Ajouter'}</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Confirmer la suppression" size="sm">
        <p className="text-sm text-surface-600 mb-6">
          Êtes-vous sûr de vouloir supprimer le compte de <strong>{deleteConfirm?.name}</strong> ? Cette action est irréversible.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>Annuler</Button>
          <Button variant="danger" onClick={handleDelete} loading={saving}>Supprimer</Button>
        </div>
      </Modal>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

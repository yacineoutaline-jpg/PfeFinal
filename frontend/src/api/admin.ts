import { api } from './client'
import type { Role, User } from '../types'

export async function getUsers() {
  const { data } = await api.get<User[]>('/administrateur/users')
  return data
}

export async function createUser(payload: {
  name: string
  email: string
  password: string
  role: Role
}) {
  const { data } = await api.post<{ message: string; user: User }>('/administrateur/users', payload)
  return data
}

export async function updateUser(
  id: number,
  payload: { name: string; email: string; role: Role }
) {
  const { data } = await api.put<{ message: string; user: User }>(`/administrateur/users/${id}`, payload)
  return data
}

export async function deleteUser(id: number) {
  const { data } = await api.delete<{ message: string }>(`/administrateur/users/${id}`)
  return data
}

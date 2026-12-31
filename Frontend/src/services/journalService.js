import api, { responseData } from './api'

function normalizeEntry(entry) {
  return {
    ...entry,
    id: entry.id || entry._id,
    body: entry.body ?? entry.content ?? '',
    date: entry.date ? String(entry.date).slice(0, 10) : String(entry.createdAt || '').slice(0, 10),
  }
}

export async function getEntries() {
  return responseData(await api.get('/journals')).map(normalizeEntry)
}

export async function createEntry(entry) {
  const payload = { ...entry, content: entry.body }
  delete payload.body
  return normalizeEntry(responseData(await api.post('/journals', payload)))
}

export async function updateEntry(id, updates) {
  const payload = { ...updates }
  if (payload.body !== undefined) {
    payload.content = payload.body
    delete payload.body
  }
  return normalizeEntry(responseData(await api.put(`/journals/${id}`, payload)))
}

export async function deleteEntry(id) {
  return responseData(await api.delete(`/journals/${id}`))
}
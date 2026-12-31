import api, { responseData } from './api'

function normalizeTask(task) {
  return {
    ...task,
    id: task.id || task._id,
    scheduledDate: task.scheduledDate ? String(task.scheduledDate).slice(0, 10) : '',
    deadline: task.deadline ? String(task.deadline).slice(0, 10) : '',
    recurrenceEndDate: task.recurrenceEndDate ? String(task.recurrenceEndDate).slice(0, 10) : '',
  }
}

export async function getTasks() {
  return responseData(await api.get('/tasks')).map(normalizeTask)
}

export async function createTask(task) {
  return normalizeTask(responseData(await api.post('/tasks', task)))
}

export async function updateTask(id, updates) {
  return normalizeTask(responseData(await api.put(`/tasks/${id}`, updates)))
}

export async function updateTaskStatus(id, status) {
  return normalizeTask(responseData(await api.patch(`/tasks/${id}/status`, { status })))
}

export async function deleteTask(id) {
  return responseData(await api.delete(`/tasks/${id}`))
}
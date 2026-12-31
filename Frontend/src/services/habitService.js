import api, { responseData } from './api'

function normalizeHabit(habit) {
  return {
    ...habit,
    id: habit.id || habit._id,
    startDate: habit.startDate ? String(habit.startDate).slice(0, 10) : '',
    endDate: habit.endDate ? String(habit.endDate).slice(0, 10) : '',
  }
}

export async function getHabits() {
  return responseData(await api.get('/habits')).map(normalizeHabit)
}

export async function getHabitHistory(id) {
  return responseData(await api.get(`/habits/${id}/history`))
}

export async function createHabit(habit) {
  return normalizeHabit(responseData(await api.post('/habits', habit)))
}

export async function updateHabit(id, updates) {
  return normalizeHabit(responseData(await api.put(`/habits/${id}`, updates)))
}

export async function deleteHabit(id) {
  return responseData(await api.delete(`/habits/${id}`))
}
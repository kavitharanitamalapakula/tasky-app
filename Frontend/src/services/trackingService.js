import api, { responseData } from './api'

export async function updateOccurrence(id, status) {
  return responseData(await api.patch(`/tracking/occurrences/${id}`, { status }))
}

export async function getDailyTracking(date) {
  return responseData(await api.get('/tracking/daily', { params: { date } }))
}

export async function getWeeklyTracking(date) {
  return responseData(await api.get('/tracking/weekly', { params: { date } }))
}

export async function getMonthlyTracking(date) {
  return responseData(await api.get('/tracking/monthly', { params: { date } }))
}

export async function getStreaks() {
  return responseData(await api.get('/tracking/streaks'))
}

export async function generateOccurrences() {
  return responseData(await api.post('/tracking/generate'))
}
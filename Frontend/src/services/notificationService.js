import api, { responseData } from './api'

function normalizeNotification(item) {
  return { ...item, id: item.id || item._id }
}

export async function getNotifications() {
  return responseData(await api.get('/notifications')).map(normalizeNotification)
}

export async function generateReminders() {
  return (responseData(await api.post('/notifications/generate-reminders')) || []).map(normalizeNotification)
}

export async function markNotificationRead(id) {
  return normalizeNotification(responseData(await api.patch(`/notifications/${id}/read`)))
}

export async function markAllNotificationsRead() {
  return responseData(await api.patch('/notifications/read-all'))
}
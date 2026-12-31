import api, { responseData } from './api'

function normalizeUser(user) {
  return { ...user, id: user.id || user._id }
}

export async function getProfile() {
  return normalizeUser(responseData(await api.get('/users/profile')))
}

export async function updateProfile(updates) {
  return normalizeUser(responseData(await api.put('/users/profile', updates)))
}

export async function changePassword(values) {
  return responseData(await api.put('/users/change-password', values))
}
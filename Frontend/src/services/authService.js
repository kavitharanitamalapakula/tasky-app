import api, { responseData } from './api'

export async function registerAccount(values) {
  return responseData(await api.post('/auth/register', values))
}

export async function loginAccount(values) {
  return responseData(await api.post('/auth/login', values))
}

export async function logoutAccount() {
  return responseData(await api.post('/auth/logout'))
}

export async function requestPasswordReset(email) {
  return responseData(await api.post('/auth/forgot-password', { email }))
}

export async function resetPassword(token, password) {
  return responseData(await api.post(`/auth/reset-password/${encodeURIComponent(token)}`, { password }))
}
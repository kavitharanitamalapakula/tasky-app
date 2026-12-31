import axios from 'axios'

export const TOKEN_KEY = 'trackwise.token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use((response) => response, (error) => {
  error.message = error.response?.data?.message || error.message
  if (error.response?.status === 401 && !error.config?.url?.startsWith('/auth/')) {
    localStorage.removeItem(TOKEN_KEY)
    window.dispatchEvent(new Event('trackwise:unauthorized'))
  }
  return Promise.reject(error)
})

export function responseData(response) {
  return response.data.data
}

export default api
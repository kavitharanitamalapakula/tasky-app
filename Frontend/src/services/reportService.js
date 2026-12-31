import api, { responseData } from './api'

export async function getReport(period, date) {
  const endpoint = { day: 'daily', week: 'weekly', month: 'monthly', daily: 'daily', weekly: 'weekly', monthly: 'monthly' }[period]
  if (!endpoint) throw new Error(`Unsupported report period: ${period}`)
  return responseData(await api.get(`/reports/${endpoint}`, { params: { date } }))
}

export async function getReportTrends() {
  return responseData(await api.get('/reports/trends'))
}

export async function getCategoryReport() {
  return responseData(await api.get('/reports/categories'))
}
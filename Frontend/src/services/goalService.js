import api, { responseData } from './api'

function normalizeGoal(goal) {
  const milestones = (goal.milestones || []).map((milestone) => ({
    ...milestone,
    id: milestone.id || milestone._id,
    dueDate: milestone.dueDate ? String(milestone.dueDate).slice(0, 10) : '',
  }))
  return {
    ...goal,
    id: goal.id || goal._id,
    targetDate: goal.targetDate ? String(goal.targetDate).slice(0, 10) : '',
    startDate: goal.startDate ? String(goal.startDate).slice(0, 10) : '',
    target: goal.target || '',
    progress: goal.progress && typeof goal.progress === 'object' ? goal.progress.percentage || 0 : goal.progress || 0,
    milestones,
  }
}

export async function getGoals() {
  return responseData(await api.get('/goals')).map(normalizeGoal)
}

export async function createGoal(goal) {
  return normalizeGoal(responseData(await api.post('/goals', goal)))
}

export async function updateGoal(id, updates) {
  return normalizeGoal(responseData(await api.put(`/goals/${id}`, updates)))
}

export async function deleteGoal(id) {
  return responseData(await api.delete(`/goals/${id}`))
}
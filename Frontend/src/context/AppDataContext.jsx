import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useAuth } from './AuthContext'
import * as taskService from '../services/taskService'
import * as habitService from '../services/habitService'
import * as goalService from '../services/goalService'
import * as journalService from '../services/journalService'
import { updateOccurrence } from '../services/trackingService'

/* eslint-disable react-refresh/only-export-components */
const AppDataContext = createContext(null)
const emptyData = { tasks: [], habits: [], goals: [], journal: [] }

function payloadFor(collection, item) {
  const payload = { ...item }
  delete payload.id
  delete payload._id
  delete payload.createdAt
  delete payload.updatedAt
  delete payload.user

  if (collection === 'habits') {
    delete payload.completedDates
    delete payload.occurrenceIdsByDate
  }
  if (collection === 'goals') {
    delete payload.progress
    delete payload.tasks
    delete payload.habits
    payload.status = payload.status === 'in-progress' ? 'active' : payload.status
    payload.milestones = (payload.milestones || []).map((milestone) => {
      const next = { ...milestone }
      if (next.id) next._id = next.id
      delete next.id
      delete next.key
      delete next.createdAt
      delete next.updatedAt
      return next
    })
  }
  if (collection === 'journal') {
    delete payload.content
  }
  return payload
}

async function withHabitHistory(habit) {
  const history = await habitService.getHabitHistory(habit.id)
  const occurrenceIdsByDate = {}
  const completedDates = []
  for (const occurrence of history) {
    const date = String(occurrence.scheduledAt).slice(0, 10)
    occurrenceIdsByDate[date] = occurrence.id || occurrence._id
    if (occurrence.status === 'completed') completedDates.push(date)
  }
  return { ...habit, occurrenceIdsByDate, completedDates }
}

function collectionService(collection) {
  const services = {
    tasks: {
      create: taskService.createTask,
      update: taskService.updateTask,
      delete: taskService.deleteTask,
    },
    habits: {
      create: habitService.createHabit,
      update: habitService.updateHabit,
      delete: habitService.deleteHabit,
    },
    goals: {
      create: goalService.createGoal,
      update: goalService.updateGoal,
      delete: goalService.deleteGoal,
    },
    journal: {
      create: journalService.createEntry,
      update: journalService.updateEntry,
      delete: journalService.deleteEntry,
    },
  }
  const service = services[collection]
  if (!service) throw new Error(`Unsupported data collection: ${collection}`)
  return service
}

export function AppDataProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id
  const [snapshot, setSnapshot] = useState({ userId: null, data: emptyData })
  const [status, setStatus] = useState({ userId: null, loading: false, error: '' })
  const requestId = useRef(0)
  const userIdRef = useRef(null)
  const data = snapshot.userId === userId ? snapshot.data : emptyData
  const loading = Boolean(userId) && (status.userId !== userId || status.loading)
  const error = status.userId === userId ? status.error : ''

  const fetchData = useCallback(async () => {
    const [tasks, habits, goals, journal] = await Promise.all([
      taskService.getTasks(),
      habitService.getHabits(),
      goalService.getGoals(),
      journalService.getEntries(),
    ])
    const habitsWithHistory = await Promise.all(habits.map(withHabitHistory))
    return { tasks, habits: habitsWithHistory, goals, journal }
  }, [])

  useEffect(() => {
    userIdRef.current = userId
  }, [userId])

  useEffect(() => {
    if (!userId) return undefined
    const ownerId = userId
    const currentRequest = ++requestId.current
    let active = true
    fetchData()
      .then((nextData) => {
        if (!active || requestId.current !== currentRequest) return
        setSnapshot({ userId: ownerId, data: nextData })
        setStatus({ userId: ownerId, loading: false, error: '' })
      })
      .catch((requestError) => {
        if (!active || requestId.current !== currentRequest) return
        setSnapshot({ userId: ownerId, data: emptyData })
        setStatus({ userId: ownerId, loading: false, error: requestError.message })
      })
    return () => {
      active = false
      requestId.current += 1
    }
  }, [userId, fetchData])

  const reload = useCallback(async () => {
    if (!userId) return
    const ownerId = userId
    const currentRequest = ++requestId.current
    setStatus({ userId: ownerId, loading: true, error: '' })
    try {
      const nextData = await fetchData()
      if (requestId.current !== currentRequest || userIdRef.current !== ownerId) return
      setSnapshot({ userId: ownerId, data: nextData })
      setStatus({ userId: ownerId, loading: false, error: '' })
    } catch (requestError) {
      if (requestId.current === currentRequest && userIdRef.current === ownerId) {
        setStatus({ userId: ownerId, loading: false, error: requestError.message })
      }
    }
  }, [userId, fetchData])

  const save = useCallback(async (collection, item) => {
    const ownerId = userId
    const service = collectionService(collection)
    const payload = payloadFor(collection, item)
    const saved = item.id
      ? await service.update(item.id, payload)
      : await service.create(payload)
    const normalized = collection === 'habits' ? await withHabitHistory(saved) : saved

    if (userIdRef.current !== ownerId) return normalized
    setStatus((current) => current.userId === ownerId ? { ...current, error: '' } : current)
    setSnapshot((current) => {
      if (current.userId !== ownerId) return current
      const entries = current.data[collection]
      const exists = entries.some((entry) => entry.id === normalized.id)
      return {
        ...current,
        data: {
          ...current.data,
          [collection]: exists
            ? entries.map((entry) => entry.id === normalized.id ? normalized : entry)
            : [...entries, normalized],
        },
      }
    })
    return normalized
  }, [userId])

  const remove = useCallback(async (collection, id) => {
    const ownerId = userId
    const service = collectionService(collection)
    await service.delete(id)
    if (userIdRef.current !== ownerId) return
    setStatus((current) => current.userId === ownerId ? { ...current, error: '' } : current)
    setSnapshot((current) => current.userId !== ownerId ? current : ({
      ...current,
      data: {
        ...current.data,
        [collection]: current.data[collection].filter((item) => item.id !== id),
      },
    }))
  }, [userId])

  const update = useCallback(async (collection, id, updates) => {
    const ownerId = userId
    const currentItem = data[collection].find((item) => item.id === id)
    if (!currentItem) throw new Error('The selected item is no longer available.')

    if (collection === 'habits' && updates.completedDates) {
      const previous = currentItem.completedDates || []
      const next = updates.completedDates
      const changedDates = [...new Set([...previous, ...next])].filter((date) => previous.includes(date) !== next.includes(date))
      const changed = await Promise.all(changedDates.map((date) => {
        const occurrenceId = currentItem.occurrenceIdsByDate?.[date]
        if (!occurrenceId) throw new Error(`No habit check-in is scheduled for ${date}.`)
        return updateOccurrence(occurrenceId, next.includes(date) ? 'completed' : 'pending')
      }))
      if (userIdRef.current !== ownerId) return
      setStatus((current) => current.userId === ownerId ? { ...current, error: '' } : current)
      const occurrenceIdsByDate = { ...currentItem.occurrenceIdsByDate }
      changed.forEach((occurrence) => {
        const date = String(occurrence.scheduledAt).slice(0, 10)
        occurrenceIdsByDate[date] = occurrence.id || occurrence._id
      })
      const normalized = { ...currentItem, ...updates, occurrenceIdsByDate }
      setSnapshot((current) => current.userId !== ownerId ? current : ({
        ...current,
        data: {
          ...current.data,
          habits: current.data.habits.map((item) => item.id === id ? normalized : item),
        },
      }))
      return normalized
    }

    if (collection === 'tasks' && updates.status) {
      const normalized = await taskService.updateTaskStatus(id, updates.status)
      const next = { ...currentItem, ...normalized }
      if (userIdRef.current !== ownerId) return normalized
      setStatus((current) => current.userId === ownerId ? { ...current, error: '' } : current)
      setSnapshot((current) => current.userId !== ownerId ? current : ({
        ...current,
        data: {
          ...current.data,
          tasks: current.data.tasks.map((item) => item.id === id ? next : item),
        },
      }))
      return normalized
    }

    const service = collectionService(collection)
    const normalized = await service.update(id, payloadFor(collection, { ...currentItem, ...updates }))
    let next = { ...currentItem, ...normalized }
    if (collection === 'habits') next = await withHabitHistory(next)
    if (collection === 'goals') {
      const refreshedGoals = await goalService.getGoals()
      next = refreshedGoals.find((goal) => goal.id === id) || next
    }
    if (userIdRef.current !== ownerId) return normalized
    setStatus((current) => current.userId === ownerId ? { ...current, error: '' } : current)
    setSnapshot((current) => current.userId !== ownerId ? current : ({
      ...current,
      data: {
        ...current.data,
        [collection]: current.data[collection].map((item) => item.id === id ? next : item),
      },
    }))
    return next
  }, [data, userId])

  const value = useMemo(() => ({
    ...data,
    loading,
    error,
    reload,
    save,
    remove,
    update,
  }), [data, loading, error, reload, save, remove, update])

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

export function useAppData() {
  const context = useContext(AppDataContext)
  if (!context) throw new Error('useAppData must be used within AppDataProvider')
  return context
}

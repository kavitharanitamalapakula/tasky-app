export function dateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parseKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

function diffDays(first, second) {
  return Math.round((parseKey(second) - parseKey(first)) / 86400000)
}

export function formatClock(time) {
  if (!time) return 'Any time'
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time)
  if (!match) return time
  const date = new Date()
  date.setHours(Number(match[1]), Number(match[2]), 0, 0)
  return date.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })
}

export function relativeTime(value) {
  if (!value) return 'Recently'
  const then = new Date(value)
  if (Number.isNaN(then.getTime())) return 'Recently'
  const minutes = Math.round((Date.now() - then.getTime()) / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  const days = Math.round(hours / 24)
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  return then.toLocaleDateString('en', { month: 'short', day: 'numeric' })
}

function startOfWeek(date) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12)
  const offset = (copy.getDay() + 6) % 7
  copy.setDate(copy.getDate() - offset)
  return copy
}

export function buildWeek(tasks, today = new Date()) {
  const start = startOfWeek(today)
  const todayK = dateKey(today)
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    const key = dateKey(date)
    const items = tasks.filter((task) => task.scheduledDate === key)
    const done = items.filter((task) => task.status === 'completed').length
    return {
      key,
      weekday: date.toLocaleDateString('en', { weekday: 'short' }),
      total: items.length,
      done,
      value: items.length ? Math.round((done / items.length) * 100) : 0,
      isToday: key === todayK,
    }
  })
}

export function calculateStreak(tasks, habits) {
  const activeDates = new Set()
  tasks.forEach((task) => {
    if (task.status === 'completed' && task.scheduledDate) activeDates.add(task.scheduledDate)
  })
  habits.forEach((habit) => {
    ;(habit.completedDates || []).forEach((date) => activeDates.add(date))
  })

  const sorted = [...activeDates].sort()
  let longest = 0
  let run = 0
  let previous = null
  sorted.forEach((key) => {
    run = previous && diffDays(previous, key) === 1 ? run + 1 : 1
    longest = Math.max(longest, run)
    previous = key
  })

  let current = 0
  const cursor = new Date()
  cursor.setHours(12, 0, 0, 0)
  if (!activeDates.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1)
  while (activeDates.has(dateKey(cursor))) {
    current += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return { current, longest: Math.max(longest, current) }
}

export function buildDayStatus(tasks) {
  const map = new Map()
  tasks.forEach((task) => {
    if (!task.scheduledDate) return
    const entry = map.get(task.scheduledDate) || { total: 0, done: 0 }
    entry.total += 1
    if (task.status === 'completed') entry.done += 1
    map.set(task.scheduledDate, entry)
  })
  return map
}

export function buildHabitDates(habits) {
  const dates = new Set()
  habits.forEach((habit) => {
    ;(habit.completedDates || []).forEach((date) => dates.add(date))
  })
  return dates
}

export function statusForDay(key, statusMap, habitDates, todayKey) {
  if (key > todayKey) return 'none'
  const entry = statusMap.get(key)
  if (!entry || !entry.total) return habitDates.has(key) ? 'all' : 'none'
  if (entry.done === entry.total) return 'all'
  if (entry.done > 0) return 'partial'
  return 'missed'
}

export function buildActivity({ tasks, goals, journal }) {
  const items = []
  tasks.forEach((task) => {
    if (task.status !== 'completed') return
    items.push({
      id: `task-${task.id}`,
      type: 'task',
      text: `${task.title} completed`,
      at: task.updatedAt || task.createdAt || `${task.scheduledDate}T12:00:00`,
    })
  })
  goals.forEach((goal) => {
    items.push({
      id: `goal-${goal.id}`,
      type: 'goal',
      text: `Goal '${goal.title}' updated`,
      at: goal.updatedAt || goal.createdAt || null,
    })
  })
  journal.forEach((entry) => {
    items.push({
      id: `journal-${entry.id}`,
      type: 'journal',
      text: 'Journal entry added',
      at: entry.updatedAt || entry.createdAt || (entry.date ? `${entry.date}T09:00:00` : null),
    })
  })
  return items.sort((first, second) => {
    const a = first.at ? new Date(first.at).getTime() : 0
    const b = second.at ? new Date(second.at).getTime() : 0
    return (Number.isNaN(b) ? 0 : b) - (Number.isNaN(a) ? 0 : a)
  })
}

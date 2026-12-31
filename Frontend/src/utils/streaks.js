export function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function computeStreaks(tasks, habits) {
  const dayHasCompleted = (date) => tasks.some((task) => task.scheduledDate === date && task.status === 'completed') || habits.some((habit) => (habit.completedDates || []).includes(date))
  let current = 0
  const cursor = new Date()
  while (current < 365) {
    if (!dayHasCompleted(dateKey(cursor))) break
    current += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  let longest = 0
  let run = 0
  for (let index = 364; index >= 0; index -= 1) {
    const date = new Date()
    date.setDate(date.getDate() - index)
    if (dayHasCompleted(dateKey(date))) { run += 1; longest = Math.max(longest, run) }
    else run = 0
  }
  return { current, longest }
}

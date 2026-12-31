export const dashboardStats = [
  { id: 'tasks', label: "Today's tasks", value: 8, delta: '+2 vs yesterday', trend: 'up' },
  { id: 'completed', label: 'Completed', value: 5, delta: '63% completion', trend: 'up' },
  { id: 'hours', label: 'Focus hours', value: '3.5', delta: '+45 min this week', trend: 'up' },
  { id: 'streak', label: 'Current streak', value: 12, delta: 'Personal best: 21', trend: 'up' },
]

export const weeklyConsistency = [
  { day: 'Mon', value: 72 },
  { day: 'Tue', value: 84 },
  { day: 'Wed', value: 65 },
  { day: 'Thu', value: 90 },
  { day: 'Fri', value: 78 },
  { day: 'Sat', value: 55 },
  { day: 'Sun', value: 88 },
]

export const categoryBreakdown = [
  { name: 'Work', value: 42, color: '#7161d4' },
  { name: 'Health', value: 28, color: '#46a37f' },
  { name: 'Learning', value: 18, color: '#d99a4e' },
  { name: 'Personal', value: 12, color: '#5f8fd4' },
]

export const focusTasks = [
  { id: 'ft-1', title: 'Review weekly goals', time: '09:00', category: 'Planning', priority: 'High', done: true },
  { id: 'ft-2', title: 'Morning workout', time: '10:30', category: 'Health', priority: 'Medium', done: true },
  { id: 'ft-3', title: 'Read 20 pages', time: '13:00', category: 'Learning', priority: 'Medium', done: false },
  { id: 'ft-4', title: 'Prepare presentation', time: '15:30', category: 'Work', priority: 'High', done: false },
  { id: 'ft-5', title: 'Evening journal', time: '20:00', category: 'Personal', priority: 'Low', done: false },
]

export const goalProgress = [
  { id: 'g-1', name: 'Run a half marathon', progress: 68, target: '12 km / week' },
  { id: 'g-2', name: 'Read 24 books this year', progress: 45, target: '2 books / month' },
  { id: 'g-3', name: 'Ship portfolio website', progress: 82, target: 'Due Feb 15' },
]

export const habitOverview = [
  { id: 'h-1', name: 'Meditation', streak: 12, rate: 90 },
  { id: 'h-2', name: 'Drink 2L water', streak: 8, rate: 76 },
  { id: 'h-3', name: 'No late-night snacks', streak: 5, rate: 61 },
]

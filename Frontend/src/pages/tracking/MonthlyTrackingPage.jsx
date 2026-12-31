import { useMemo, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import { useAppData } from '../../context/AppDataContext'
import { TrackingNav } from './DailyTrackingPage'

function dateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatTaskTime(time) {
  if (!time) return 'Any time'
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time)
  if (!match) return time
  const date = new Date()
  date.setHours(Number(match[1]), Number(match[2]), 0, 0)
  return date.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })
}

export default function MonthlyTrackingPage() {
  const { tasks } = useAppData()
  const [month, setMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })
  const [selected, setSelected] = useState(() => dateKey(new Date()))
  const today = dateKey(new Date())
  const tasksByDate = useMemo(() => tasks.reduce((days, task) => {
    if (!days[task.scheduledDate]) days[task.scheduledDate] = []
    days[task.scheduledDate].push(task)
    return days
  }, {}), [tasks])
  const monthKey = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`
  const monthTasks = tasks.filter((task) => task.scheduledDate?.startsWith(monthKey))
  const completedThisMonth = monthTasks.filter((task) => task.status === 'completed').length
  const cells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1)
    const offset = (first.getDay() + 6) % 7
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7
    return Array.from({ length: cellCount }, (_, index) => {
      const date = new Date(month.getFullYear(), month.getMonth(), index - offset + 1)
      return { date: dateKey(date), inMonth: date.getMonth() === month.getMonth() }
    })
  }, [month])
  const dayTasks = [...(tasksByDate[selected] || [])].sort((first, second) => {
    if (!first.scheduledTime) return second.scheduledTime ? 1 : first.title.localeCompare(second.title)
    if (!second.scheduledTime) return -1
    return first.scheduledTime.localeCompare(second.scheduledTime) || first.title.localeCompare(second.title)
  })
  const completedSelected = dayTasks.filter((task) => task.status === 'completed').length
  const selectedScore = dayTasks.length ? Math.round(completedSelected / dayTasks.length * 100) : 0
  const monthLabel = month.toLocaleDateString('en', { month: 'long', year: 'numeric' })

  function dayClass(date) {
    const day = tasksByDate[date] || []
    if (!day.length) return ''
    if (day.every((task) => task.status === 'completed')) return 'calendar-day-done'
    if (day.some((task) => task.status === 'completed')) return 'calendar-day-partial'
    if (day.some((task) => task.status === 'missed') || date < today) return 'calendar-day-missed'
    return ''
  }

  function changeMonth(offset) {
    const nextMonth = new Date(month.getFullYear(), month.getMonth() + offset, 1)
    setMonth(nextMonth)
    setSelected(dateKey(nextMonth))
  }

  function goToToday() {
    const currentDate = new Date()
    setMonth(new Date(currentDate.getFullYear(), currentDate.getMonth(), 1))
    setSelected(dateKey(currentDate))
  }

  return <>
    <PageHeader eyebrow="NOTICE YOUR PATTERNS" title="Monthly tracking" description="Zoom out to see the progress hiding in your everyday." />
    <TrackingNav />
    <section className="monthly-layout">
      <div className="panel month-panel">
        <div className="calendar-toolbar">
          <div className="calendar-title">
            <span className="calendar-title-icon"><CalendarDays size={19} /></span>
            <div><h2>Activity calendar</h2><p>{monthTasks.length} {monthTasks.length === 1 ? 'task' : 'tasks'} · {completedThisMonth} completed</p></div>
          </div>
          <div className="calendar-controls">
            <button className="icon-button" aria-label="Previous month" onClick={() => changeMonth(-1)}><ChevronLeft size={19} /></button>
            <strong>{monthLabel}</strong>
            <button className="icon-button" aria-label="Next month" onClick={() => changeMonth(1)}><ChevronRight size={19} /></button>
            <button className="calendar-today-button" onClick={goToToday}>Today</button>
          </div>
        </div>
        <div className="month-grid">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <span className="month-weekday" key={day}>{day}</span>)}
          {cells.map(({ date, inMonth }) => {
            const count = (tasksByDate[date] || []).length
            const dayNumber = new Date(`${date}T12:00:00`).getDate()
            const classes = [
              'calendar-day',
              inMonth ? '' : 'calendar-outside',
              dayClass(date),
              date === today ? 'calendar-day-today' : '',
              selected === date ? 'calendar-selected' : '',
            ].filter(Boolean).join(' ')

            return <button
              type="button"
              key={date}
              className={classes}
              aria-label={`${new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}${count ? `, ${count} ${count === 1 ? 'task' : 'tasks'}` : ', no tasks'}`}
              aria-pressed={selected === date}
              onClick={() => setSelected(date)}
            >
              <span>{dayNumber}</span>
              {count > 0 && <i className="calendar-day-marker" aria-hidden="true" />}
            </button>
          })}
        </div>
        <div className="calendar-legend">
          <span><i className="legend-done" />Completed</span>
          <span><i className="legend-partial" />In progress</span>
          <span><i className="legend-missed" />Missed</span>
          <span><i className="legend-empty" />No tasks</span>
        </div>
      </div>
      <aside className="panel selected-day-panel">
        <span className="eyebrow">SELECTED DAY</span>
        <h2>{new Date(`${selected}T12:00:00`).toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</h2>
        <div className="selected-day-progress">
          <strong>{selectedScore}%</strong>
          <span>{completedSelected} of {dayTasks.length} {dayTasks.length === 1 ? 'task' : 'tasks'} complete</span>
        </div>
        <div className="selected-day-progress-track" role="img" aria-label={`${selectedScore}% of tasks completed`}>
          <span style={{ width: `${selectedScore}%` }} />
        </div>
        <div className="day-agenda">
          <div className="day-agenda-heading">
            <h3>Day agenda</h3>
            <span>{dayTasks.length} {dayTasks.length === 1 ? 'task' : 'tasks'}</span>
          </div>
          {dayTasks.length ? <ol className="day-agenda-list">
            {dayTasks.map((task) => <li className="day-agenda-item" key={task.id}>
              <span className="day-agenda-time">{formatTaskTime(task.scheduledTime)}</span>
              <span className={`status-dot status-dot-${task.status}`} aria-hidden="true" />
              <div className="day-agenda-details">
                <strong>{task.title}</strong>
                <small>{task.category} · {task.status.replace('-', ' ')}</small>
              </div>
            </li>)}
          </ol> : <p className="day-agenda-empty">Nothing scheduled yet. Enjoy the breathing room.</p>}
        </div>
      </aside>
    </section>
  </>
}
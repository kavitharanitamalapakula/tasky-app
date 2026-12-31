import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/layout/PageHeader'
import TaskStatusBadge from '../../components/tasks/TaskStatusBadge'
import { getDailyTracking, updateOccurrence } from '../../services/trackingService'

function shiftDate(date, amount) {
  const result = new Date(`${date}T12:00:00`)
  result.setDate(result.getDate() + amount)
  return result.toISOString().slice(0, 10)
}

export default function DailyTrackingPage() {
  const { habits, update } = useAppData()
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [occurrences, setOccurrences] = useState([])
  const [trackingError, setTrackingError] = useState('')

  useEffect(() => {
    let active = true
    getDailyTracking(date)
      .then((items) => {
        if (!active) return
        setOccurrences(items)
        setTrackingError('')
      })
      .catch((error) => {
        if (active) setTrackingError(error.message)
      })
    return () => { active = false }
  }, [date])

  const scheduled = occurrences.filter((occurrence) => occurrence.activityType === 'task')
  const done = scheduled.filter((task) => task.status === 'completed').length
  const score = scheduled.length ? Math.round(done / scheduled.length * 100) : 0
  const dateTitle = new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })
  async function setTaskStatus(occurrence, status) {
    try {
      const updated = await updateOccurrence(occurrence.id || occurrence._id, status)
      await update('tasks', occurrence.activity, { status })
      setOccurrences((current) => current.map((item) =>
        (item.id || item._id) === (updated.id || updated._id) ? updated : item
      ))
      toast.success('Activity status updated.')
    } catch (error) {
      toast.error(error.message)
    }
  }
  async function toggleHabit(habit, checked) {
    const dates = habit.completedDates || []
    try {
      await update('habits', habit.id, { completedDates: checked ? dates.filter((item) => item !== date) : [...dates, date] })
      toast.success(checked ? 'Check-in removed.' : 'Habit checked in!')
    } catch (error) {
      toast.error(error.message)
    }
  }
  return <>
    <PageHeader eyebrow="YOUR PROGRESS, YOUR WAY" title="Daily tracking" description="See what happened today and adjust your plan as you go." />
    <TrackingNav />
    <section className="tracking-date-bar"><button className="icon-button" aria-label="Previous day" onClick={() => setDate((current) => shiftDate(current, -1))}><ArrowLeft size={18} /></button><div><strong>{dateTitle}</strong><span>{date === new Date().toISOString().slice(0, 10) ? 'Today' : 'Selected day'}</span></div><button className="icon-button" aria-label="Next day" onClick={() => setDate((current) => shiftDate(current, 1))}><ArrowRight size={18} /></button><input className="input date-picker-small" type="date" value={date} onChange={(event) => setDate(event.target.value)} /></section>
    <section className="tracking-score"><div><span className="eyebrow">DAILY CONSISTENCY</span><strong>{score}%</strong><p>{done} of {scheduled.length} scheduled tasks completed</p></div><div className="progress-track"><span style={{ width: `${score}%` }} /></div></section>
    <section className="panel"><div className="section-heading"><div><h2>Activities for the day</h2><p>Update each activity as your day unfolds</p></div><Link to="/tasks">Manage tasks →</Link></div>
      {trackingError && <div className="auth-error">{trackingError}</div>}
      {scheduled.length ? <div className="tracking-list">{scheduled.map((task) => <div className="tracking-row" key={task.id || task._id}><span className="tracking-time">{task.scheduledAt ? new Date(task.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}</span><div className="tracking-task"><strong>{task.title}</strong><small>{task.category}</small></div><select className={`status-select status-${task.status}`} aria-label={`Status for ${task.title}`} value={task.status} disabled={task.status === 'missed'} title={task.status === 'missed' ? 'Missed task status is locked.' : undefined} onChange={(event) => setTaskStatus(task, event.target.value)}>{['pending', 'completed', 'missed', 'skipped', 'cancelled'].map((status) => <option key={status} value={status}>{status.replace('-', ' ')}</option>)}</select><TaskStatusBadge status={task.status} /></div>)}</div> : <div className="inline-empty"><span>No tasks scheduled for this day.</span><Link to="/tasks">Add a task</Link></div>}
    </section>
    {habits.length > 0 && <section className="panel habit-tracking-panel"><div className="section-heading"><div><h2>Habit check-ins</h2><p>Your routines for today</p></div><Link to="/habits">Manage habits →</Link></div>{habits.filter((habit) => habit.active !== false).map((habit) => { const checked = (habit.completedDates || []).includes(date); return <div className="tracking-row" key={habit.id}><span className="habit-symbol">✳</span><div className="tracking-task"><strong>{habit.name}</strong><small>{habit.category} · {habit.targetTime || 'Any time'}</small></div><button className={`habit-check-button tracking-check${checked ? ' habit-checked' : ''}`} onClick={() => toggleHabit(habit, checked)}>{checked ? '✓ Done' : 'Check in'}</button></div> })}</section>}
  </>
}

export function TrackingNav() {
  return <nav className="tracking-nav"><Link to="/tracking/daily">Daily</Link><Link to="/tracking/weekly">Weekly</Link><Link to="/tracking/monthly">Monthly</Link><Link to="/tracking/streaks">Streaks</Link><Link to="/tracking/missed">Missed</Link></nav>
}

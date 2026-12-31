import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2, Circle, Clock3, Flame, ListChecks, Sparkles, Target, Trophy } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import PageHeader from '../components/layout/PageHeader'
import { computeStreaks, dateKey } from '../utils/streaks'

const motivation = [
  'Every small step today makes tomorrow easier.',
  'Consistency beats intensity — show up again.',
  'Your future self is built by what you do today.',
  'Progress, not perfection. One task at a time.',
  'The day is yours — start with one small win.',
]

function greetingFor(hour) {
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Dashboard() {
  const { user } = useAuth()
  const { tasks, habits, goals, update } = useAppData()

  const dayKey = dateKey(new Date())
  const hour = new Date().getHours()
  const today = useMemo(() => tasks.filter((task) => task.scheduledDate === dayKey), [tasks, dayKey])
  const completed = today.filter((task) => task.status === 'completed').length
  const pending = today.filter((task) => task.status === 'pending' || task.status === 'in-progress').length
  const missed = today.filter((task) => task.status === 'missed').length
  const percentage = today.length ? Math.round((completed / today.length) * 100) : 0
  const streaks = useMemo(() => computeStreaks(tasks, habits), [tasks, habits])
  const nextTask = useMemo(() => today.find((task) => task.status === 'pending' || task.status === 'in-progress'), [today])

  const weekData = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - 6 + index)
    const key = dateKey(date)
    const items = tasks.filter((task) => task.scheduledDate === key)
    const value = items.length ? Math.round(items.filter((task) => task.status === 'completed').length / items.length * 100) : 0
    return { day: date.toLocaleDateString('en', { weekday: 'short' }), value }
  }), [tasks])

  const upcoming = useMemo(() => tasks
    .filter((task) => task.status !== 'completed' && task.scheduledDate > dayKey)
    .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate))
    .slice(0, 3), [tasks, dayKey])

  const activeHabits = habits.filter((habit) => habit.active !== false)
  const doneHabitsToday = activeHabits.filter((habit) => (habit.completedDates || []).includes(dayKey))
  const activeGoals = goals.filter((goal) => goal.status !== 'completed').slice(0, 3)
  const achievements = useMemo(() => {
    const notes = []
    if (completed > 0) notes.push(`${completed} ${completed === 1 ? 'task' : 'tasks'} completed today`)
    if (streaks.current > 0) notes.push(`${streaks.current}-day streak going strong`)
    if (doneHabitsToday.length > 0) notes.push(`${doneHabitsToday.length} ${doneHabitsToday.length === 1 ? 'habit' : 'habits'} checked off today`)
    if (notes.length === 0 && tasks.length > 0) notes.push('Your plan is ready — a fresh start awaits')
    return notes.slice(0, 3)
  }, [completed, streaks, doneHabitsToday, tasks])

  const message = motivation[new Date().getDate() % motivation.length]

  async function toggleTask(task) {
    try {
      await update('tasks', task.id, { status: task.status === 'completed' ? 'pending' : 'completed' })
    } catch (error) {
      toast.error(error.message)
    }
  }

  return <div className="dashboard-page">
    <PageHeader
      eyebrow={new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()}
      title={`${greetingFor(hour)}, ${user?.name?.split(' ')[0] || 'there'}`}
      description={message}
      action={<div className="dashboard-date"><CalendarDays size={15} />{new Date().toLocaleDateString('en', { month: 'short', day: 'numeric' })}</div>}
    />

    <section className="dashboard-hero" aria-label="Daily focus">
      <div className="dashboard-hero-copy">
        <span className="dashboard-hero-kicker"><Sparkles size={14} /> TODAY'S INTENTION</span>
        <h2>{nextTask ? `Next up: ${nextTask.title}` : today.length ? 'Everything planned is done — enjoy it' : 'A calm day — add a task to guide it'}</h2>
        <p>{nextTask ? `${pending} ${pending === 1 ? 'task' : 'tasks'} still ahead. Start with this one and let the momentum build.` : today.length ? 'You have completed your plan for today. Take a moment to appreciate it.' : 'Your schedule is clear. One small task can set the tone for the week.'}</p>
        <Link to="/tasks">Open today's plan <ArrowRight size={15} /></Link>
      </div>
      <div className="dashboard-hero-progress" role="img" aria-label={`Today's consistency: ${percentage}%`}>
        <div className="dashboard-hero-ring" style={{ '--progress': `${percentage}%` }}>
          <span>{percentage}%</span>
          <small>today</small>
        </div>
      </div>
    </section>

    <section className="summary-grid" aria-label="Today at a glance">
      <Summary icon={ListChecks} label="Today's activities" value={today.length} color="lavender" />
      <Summary icon={CheckCircle2} label="Completed" value={completed} color="green" />
      <Summary icon={Clock3} label="Pending" value={pending} color="peach" />
      <Summary icon={Circle} label="Missed" value={missed} color="red" />
      <Summary icon={Flame} label="Current streak" value={`${streaks.current}${streaks.current === 1 ? ' day' : ' days'}`} color="yellow" />
      <Summary icon={Trophy} label="Longest streak" value={`${streaks.longest}${streaks.longest === 1 ? ' day' : ' days'}`} color="lavender" />
    </section>

    <div className="dashboard-grid">
      <section className="panel dashboard-chart">
        <div className="section-heading"><div><h2>Your weekly rhythm</h2><p>Daily consistency over the last 7 days</p></div><Link to="/reports">View reports <ArrowUpRight size={15} /></Link></div>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weekData} margin={{ top: 12, right: 5, left: -22, bottom: 0 }}>
              <defs><linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c65d1" stopOpacity={0.2} /><stop offset="95%" stopColor="#7c65d1" stopOpacity={0.01} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--border)" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
              <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
              <Tooltip formatter={(value) => [`${value}%`, 'Consistency']} contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface)' }} />
              <Area type="monotone" dataKey="value" stroke="#806add" strokeWidth={2.5} fill="url(#scoreFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel today-panel">
        <div className="section-heading"><div><h2>Today's plan</h2><p>{today.length ? `${completed} of ${today.length} done` : 'Your day, thoughtfully planned'}</p></div><Link to="/tasks">See all <ArrowUpRight size={15} /></Link></div>
        {today.length ? <div className="mini-task-list">{today.slice(0, 3).map((task) => (
          <div className="mini-task" key={task.id}>
            <button className={`mini-check${task.status === 'completed' ? ' mini-check-done' : ''}`} disabled={task.status === 'missed'} aria-label={`Toggle ${task.title}`} onClick={() => toggleTask(task)}>{task.status === 'completed' && <Check size={13} />}</button>
            <div className="mini-task-copy"><strong>{task.title}</strong><span>{task.scheduledTime || 'Today'} · {task.category || 'Personal'}</span></div>
            <span className={`status-badge status-${task.status}`}>{task.status.replace('-', ' ')}</span>
            <Link className="icon-button" to="/tasks" aria-label={`Edit ${task.title} in Tasks`}><ArrowUpRight size={15} /></Link>
          </div>
        ))}</div> : <div className="inline-empty"><Circle size={20} /><span>Your schedule is clear. Add a task to get started.</span><Link to="/tasks">Add one</Link></div>}
        <Link className="panel-bottom-link" to="/tracking/daily"><CalendarDays size={15} /> Open daily review <ArrowRight size={15} /></Link>
      </section>

      <section className="panel upcoming-panel">
        <div className="section-heading"><div><h2>Coming up</h2><p>What's next on your list</p></div><Link to="/tasks">All tasks <ArrowUpRight size={15} /></Link></div>
        {upcoming.length ? <div className="upcoming-list">{upcoming.map((task) => (
          <div className="upcoming-item" key={task.id}>
            <span className="upcoming-date"><strong>{new Date(`${task.scheduledDate}T12:00:00`).getDate()}</strong><small>{new Date(`${task.scheduledDate}T12:00:00`).toLocaleDateString('en', { month: 'short' })}</small></span>
            <span><strong>{task.title}</strong><small>{task.scheduledTime || task.category || 'Personal'}</small></span>
          </div>
        ))}</div> : <div className="inline-empty"><span>No upcoming tasks. Plan something ahead?</span><Link to="/tasks">Add task</Link></div>}
        <div className="panel-habits">
          <span className="panel-habits-title">Today's habits</span>
          {activeHabits.length ? <div className="habit-pills">{activeHabits.slice(0, 4).map((habit) => (
            <span key={habit.id} className={`habit-pill${(habit.completedDates || []).includes(dayKey) ? ' habit-pill-done' : ''}`}>{habit.name}</span>
          ))}</div> : <p className="muted">No active habits yet. <Link to="/habits">Start one</Link></p>}
        </div>
      </section>

      <section className="panel activity-panel">
        <div className="section-heading"><div><h2>Your growth</h2><p>Goals and recent wins</p></div><Link to="/goals">All goals <ArrowUpRight size={15} /></Link></div>
        {activeGoals.length ? <div className="goal-progress-list">{activeGoals.map((goal) => (
          <div className="goal-progress-item" key={goal.id}>
            <div className="goal-progress-head-row"><span className="goal-progress-name"><Target size={13} /> {goal.title}</span><strong>{goal.progress || 0}%</strong></div>
            <div className="progress-track"><span style={{ width: `${goal.progress || 0}%` }} /></div>
          </div>
        ))}</div> : <div className="inline-empty"><Target size={20} /><span>No active goals yet.</span><Link to="/goals">Set one</Link></div>}
        <div className="recent-row"><span>Recent wins</span>{achievements.length ? achievements.map((note) => <span className="recent-chip" key={note}>{note}</span>) : <span className="muted">Your wins will appear here.</span>}</div>
      </section>
    </div>
  </div>
}

function Summary({ icon: Icon, label, value, color }) {
  return <article className="summary-card"><span className={`summary-icon icon-${color}`}><Icon size={18} /></span><span className="summary-label">{label}</span><strong className="summary-value">{value}</strong></article>
}

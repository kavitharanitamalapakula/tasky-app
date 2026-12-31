import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, Check, Circle, CircleCheck, Clock3, ListChecks, Sparkles, Target } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import PageHeader from '../components/layout/PageHeader'
import TaskStatusBadge from '../components/tasks/TaskStatusBadge'

function dateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const dayKey = dateKey(new Date())
const weekDays = Array.from({ length: 7 }, (_, index) => {
  const date = new Date()
  date.setDate(date.getDate() - 6 + index)
  return dateKey(date)
})

export default function Dashboard() {
  const { user } = useAuth()
  const { tasks, habits, goals, journal, update } = useAppData()
  const todaysTasks = tasks.filter((task) => task.scheduledDate === dayKey)
  const completed = todaysTasks.filter((task) => task.status === 'completed').length
  const pending = todaysTasks.filter((task) => task.status === 'pending' || task.status === 'in-progress').length
  const missed = todaysTasks.filter((task) => task.status === 'missed').length
  const score = todaysTasks.length ? Math.round((completed / todaysTasks.length) * 100) : 0
  const chartData = useMemo(() => weekDays.map((date) => {
    const items = tasks.filter((task) => task.scheduledDate === date)
    return { day: new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'short' }), value: items.length ? Math.round(items.filter((task) => task.status === 'completed').length / items.length * 100) : 0 }
  }), [tasks])
  const upcoming = tasks.filter((task) => task.status !== 'completed' && task.scheduledDate > dayKey).sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate)).slice(0, 4)
  const recent = [...tasks].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 3)

  async function toggleTask(task) {
    try {
      await update('tasks', task.id, { status: task.status === 'completed' ? 'pending' : 'completed' })
    } catch (error) {
      toast.error(error.message)
    }
  }

  return <div className="dashboard-page">
    <PageHeader title={`Good ${new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, ${user?.name?.split(' ')[0] || 'there'}! 👋`} description="Let's stay consistent and achieve your goals today." action={<div className="dashboard-date"><CalendarDays size={15} />{new Date().toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</div>} />
    <section className="dashboard-hero" aria-label="Daily focus">
      <div className="dashboard-hero-copy">
        <span className="dashboard-hero-kicker"><Sparkles size={14} /> YOUR DAILY FOCUS</span>
        <h2>{todaysTasks.length ? `${completed} of ${todaysTasks.length} tasks complete` : 'Make room for what matters'}</h2>
        <p>{todaysTasks.length ? pending ? `${pending} ${pending === 1 ? 'task' : 'tasks'} still ahead. Keep your momentum going.` : 'You’re all caught up for today. Take a moment to celebrate.' : 'Your schedule is clear. Add a task to give today a little direction.'}</p>
        <Link to="/tasks">View your tasks <ArrowRight size={15} /></Link>
      </div>
      <div className="dashboard-hero-progress" role="img" aria-label={`Today's task completion: ${score}%`}>
        <div className="dashboard-hero-ring" style={{ '--progress': `${score}%` }}>
          <span>{score}%</span>
          <small>complete</small>
        </div>
      </div>
    </section>
    <section className="summary-grid">
      <Summary icon={ListChecks} label="Total Tasks" value={todaysTasks.length} color="lavender" />
      <Summary icon={CircleCheck} label="Completed" value={completed} color="green" />
      <Summary icon={Clock3} label="Pending" value={pending} color="peach" />
      <Summary icon={Circle} label="Missed" value={missed} color="red" />
    </section>
    <div className="dashboard-grid">
      <section className="panel dashboard-chart"><div className="section-heading"><div><h2>Your weekly rhythm</h2><p>Daily consistency at a glance</p></div><Link to="/reports">View reports <ArrowUpRight size={15} /></Link></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 12, right: 5, left: -22, bottom: 0 }}><defs><linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c65d1" stopOpacity={0.2} /><stop offset="95%" stopColor="#7c65d1" stopOpacity={0.01} /></linearGradient></defs><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--border)" /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} /><YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} /><Tooltip formatter={(value) => [`${value}%`, 'Consistency']} contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface)' }} /><Area type="monotone" dataKey="value" stroke="#806add" strokeWidth={2.5} fill="url(#scoreFill)" /></AreaChart></ResponsiveContainer></div></section>
      <section className="panel today-panel"><div className="section-heading"><div><h2>Today's tasks</h2><p>{todaysTasks.length ? `${completed} of ${todaysTasks.length} done` : 'Your day, thoughtfully planned'}</p></div><Link to="/tasks">See all <ArrowUpRight size={15} /></Link></div>
        {todaysTasks.length ? <div className="mini-task-list">{todaysTasks.slice(0, 2).map((task) => <div className="mini-task" key={task.id}><button className={`mini-check${task.status === 'completed' ? ' mini-check-done' : ''}`} disabled={task.status === 'missed'} aria-label={`Toggle ${task.title}`} onClick={() => toggleTask(task)}>{task.status === 'completed' && <Check size={13} />}</button><div className="mini-task-copy"><strong>{task.title}</strong><span>{task.scheduledTime || 'Today'} · {task.category}</span></div><TaskStatusBadge status={task.status} /></div>)}</div> : <div className="inline-empty"><Circle size={20} /><span>Your schedule is clear. Add a task to get started.</span><Link to="/tasks">Add one</Link></div>}
        <Link className="panel-bottom-link" to="/tracking/daily"><CalendarDays size={15} /> Open daily tracking <ArrowRight size={15} /></Link>
      </section>
      <section className="panel upcoming-panel"><div className="section-heading"><div><h2>Coming up</h2><p>What’s next on your list</p></div><Link to="/tasks">All tasks <ArrowUpRight size={15} /></Link></div>
        {upcoming.length ? <div className="upcoming-list">{upcoming.slice(0, 2).map((task) => <div className="upcoming-item" key={task.id}><span className="upcoming-date"><strong>{new Date(`${task.scheduledDate}T12:00:00`).getDate()}</strong><small>{new Date(`${task.scheduledDate}T12:00:00`).toLocaleDateString('en', { month: 'short' })}</small></span><span><strong>{task.title}</strong><small>{task.scheduledTime || task.category}</small></span></div>)}</div> : <div className="inline-empty"><span>No upcoming tasks. Plan something ahead?</span><Link to="/tasks">Add task</Link></div>}
      </section>
      <section className="panel activity-panel"><div className="section-heading"><div><h2>Your space</h2><p>A little of everything you’re building</p></div><Link to="/habits">Explore <ArrowUpRight size={15} /></Link></div><div className="space-stat-row"><div><span className="space-stat-icon space-violet"><Target size={17} /></span><span><strong>{goals.length}</strong><small>active goals</small></span></div><div><span className="space-stat-icon space-green"><Sparkles size={17} /></span><span><strong>{habits.filter((habit) => habit.active !== false).length}</strong><small>active habits</small></span></div><div><span className="space-stat-icon space-yellow"><CircleCheck size={17} /></span><span><strong>{journal.length}</strong><small>journal notes</small></span></div></div><div className="recent-row"><span>Recent tasks</span>{recent.length ? recent.map((task) => <span className="recent-chip" key={task.id}>{task.title}</span>) : <span className="muted">Your recent activity will appear here.</span>}</div></section>
    </div>
  </div>
}

function Summary({ icon: Icon, label, value, color }) {
  return <article className="summary-card"><span className={`summary-icon icon-${color}`}><Icon size={18} /></span><span className="summary-label">{label}</span><strong className="summary-value">{value}</strong></article>
}
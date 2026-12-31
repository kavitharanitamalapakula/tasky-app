import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarCheck, CheckCircle2, Flame, ListChecks, Sparkles, Target, Timer } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import StatCard from '../components/dashboard/StatCard'
import ConsistencyChart from '../components/dashboard/ConsistencyChart'
import FocusTaskList from '../components/dashboard/FocusTaskList'
import GoalProgressList from '../components/dashboard/GoalProgressList'
import { dashboardStats, focusTasks, goalProgress, habitOverview, weeklyConsistency } from '../utils/dummyData'

const statIcons = {
  tasks: ListChecks,
  completed: CheckCircle2,
  hours: Timer,
  streak: Flame,
}

const greeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Dashboard() {
  const [tasks, setTasks] = useState(focusTasks)
  const completed = tasks.filter((task) => task.done).length
  const completion = tasks.length ? Math.round((completed / tasks.length) * 100) : 0
  const nextTask = useMemo(() => tasks.find((task) => !task.done), [tasks])

  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task))
  }

  return (
    <div className="dashboard-page">
      <PageHeader
        title={`${greeting()}, Alex!`}
        description="Here is how your consistency is shaping up this week."
        action={<div className="dashboard-date"><CalendarCheck size={15} />{new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</div>}
      />

      <section className="dashboard-hero" aria-label="Today's focus">
        <div className="dashboard-hero-copy">
          <span className="dashboard-hero-kicker"><Sparkles size={14} /> TODAY'S FOCUS</span>
          <h2>{nextTask ? `Next up: ${nextTask.title}` : 'Everything is done — nice work!'}</h2>
          <p>{nextTask ? `Scheduled for ${nextTask.time}. ${tasks.length - completed} more ${tasks.length - completed === 1 ? 'task' : 'tasks'} to go today.` : 'You have completed every task on your list for today.'}</p>
          <Link to="/tasks">Open your tasks <ArrowRight size={15} /></Link>
        </div>
        <div className="dashboard-hero-progress" role="img" aria-label={`Today's completion: ${completion}%`}>
          <div className="dashboard-hero-ring" style={{ '--progress': `${completion}%` }}>
            <span>{completion}%</span>
            <small>complete</small>
          </div>
        </div>
      </section>

      <section className="stat-grid" aria-label="Key numbers">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} icon={statIcons[stat.id]} label={stat.label} value={stat.value} delta={stat.delta} trend={stat.trend} />
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="panel dashboard-chart">
          <div className="section-heading">
            <div>
              <h2>Weekly consistency</h2>
              <p>Percentage of planned activities completed</p>
            </div>
            <Link to="/reports">View reports <ArrowUpRight size={15} /></Link>
          </div>
          <ConsistencyChart data={weeklyConsistency} />
        </section>

        <section className="panel today-panel">
          <div className="section-heading">
            <div>
              <h2>Today's focus</h2>
              <p>{completed} of {tasks.length} done</p>
            </div>
            <Link to="/tasks">See all <ArrowUpRight size={15} /></Link>
          </div>
          <FocusTaskList tasks={tasks.slice(0, 4)} onToggle={toggleTask} />
          <Link className="panel-bottom-link" to="/tracking/daily"><CalendarCheck size={15} /> Open daily tracking <ArrowRight size={15} /></Link>
        </section>

        <section className="panel goals-panel">
          <div className="section-heading">
            <div>
              <h2>Goal progress</h2>
              <p>Moving steadily toward your targets</p>
            </div>
            <Link to="/goals">All goals <ArrowUpRight size={15} /></Link>
          </div>
          <GoalProgressList goals={goalProgress} />
        </section>

        <section className="panel habits-panel">
          <div className="section-heading">
            <div>
              <h2>Habit streaks</h2>
              <p>Small routines, big momentum</p>
            </div>
            <Link to="/habits">All habits <ArrowUpRight size={15} /></Link>
          </div>
          <div className="habit-overview-list">
            {habitOverview.map((habit) => (
              <div className="habit-overview-item" key={habit.id}>
                <span className="habit-overview-icon"><Flame size={15} /></span>
                <div className="habit-overview-copy">
                  <strong>{habit.name}</strong>
                  <small>{habit.streak}-day streak · {habit.rate}% completion</small>
                </div>
                <div className="progress-track habit-rate-track"><span style={{ width: `${habit.rate}%` }} /></div>
              </div>
            ))}
          </div>
          <Link className="panel-bottom-link" to="/habits">Manage habits <ArrowRight size={15} /></Link>
        </section>
      </div>
    </div>
  )
}

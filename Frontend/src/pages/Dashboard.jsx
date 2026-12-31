import { useMemo } from 'react'
import { CalendarDays, CircleAlert, CircleCheck, Clock3, Hand, Heart, ListChecks } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import StatTiles from '../components/dashboard/StatTiles'
import ConsistencyRing from '../components/dashboard/ConsistencyRing'
import StreakCard from '../components/dashboard/StreakCard'
import WeeklyBars from '../components/dashboard/WeeklyBars'
import MonthCalendar from '../components/dashboard/MonthCalendar'
import TodayList from '../components/dashboard/TodayList'
import QuickActions from '../components/dashboard/QuickActions'
import ActivityFeed from '../components/dashboard/ActivityFeed'
import ConsistencyTrend from '../components/dashboard/ConsistencyTrend'
import GoalHighlight from '../components/dashboard/GoalHighlight'
import MotivationCard from '../components/dashboard/MotivationCard'
import { buildActivity, buildWeek, calculateStreak, dateKey } from '../utils/dashboard'

export default function Dashboard() {
  const { user } = useAuth()
  const { tasks, habits, goals, journal, update } = useAppData()

  const today = new Date()
  const dayKey = dateKey(today)
  const hours = today.getHours()
  const greeting = hours < 12 ? 'Good Morning' : hours < 17 ? 'Good Afternoon' : 'Good Evening'
  const firstName = user?.name?.split(' ')[0] || 'there'
  const dateLabel = today.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  const todaysTasks = tasks
    .filter((task) => task.scheduledDate === dayKey)
    .sort((first, second) => (first.scheduledTime || '99:99').localeCompare(second.scheduledTime || '99:99'))
  const completed = todaysTasks.filter((task) => task.status === 'completed').length
  const pending = todaysTasks.filter((task) => task.status === 'pending' || task.status === 'in-progress').length
  const missed = todaysTasks.filter((task) => task.status === 'missed').length
  const score = todaysTasks.length ? Math.round((completed / todaysTasks.length) * 100) : 0

  const week = useMemo(() => buildWeek(tasks), [tasks])
  const streak = useMemo(() => calculateStreak(tasks, habits), [tasks, habits])
  const activity = useMemo(() => buildActivity({ tasks, goals, journal }).slice(0, 3), [tasks, goals, journal])
  const primaryGoal = useMemo(
    () => goals.find((goal) => goal.status === 'active') || goals.find((goal) => goal.status !== 'paused') || goals[0] || null,
    [goals],
  )

  const stats = [
    { label: 'Total Tasks', value: todaysTasks.length, icon: ListChecks, tone: 'purple' },
    { label: 'Completed', value: completed, icon: CircleCheck, tone: 'green' },
    { label: 'Pending', value: pending, icon: Clock3, tone: 'amber' },
    { label: 'Missed', value: missed, icon: CircleAlert, tone: 'red' },
  ]

  async function toggleTask(task) {
    try {
      await update('tasks', task.id, { status: task.status === 'completed' ? 'pending' : 'completed' })
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="dash-page">
      <header className="dash-head">
        <div className="dash-head-copy">
          <h1>
            {greeting}, {firstName}!
            <Hand className="dash-wave" size={28} aria-hidden="true" />
          </h1>
          <p>Let&apos;s stay consistent and achieve your goals today.</p>
        </div>
        <div className="dash-head-side">
          <span className="dash-date">
            <CalendarDays size={16} aria-hidden="true" />
            {dateLabel}
          </span>
          <span className="dash-motto">
            <span>Dream Big...<br />Stay Consistent...</span>
            <Heart size={15} aria-hidden="true" />
          </span>
        </div>
      </header>

      <section className="dash-kpis" aria-label="Today at a glance">
        <StatTiles stats={stats} />
        <ConsistencyRing score={score} done={completed} total={todaysTasks.length} />
      </section>

      <div className="dash-layout">
        <div className="dash-main">
          <div className="dash-row dash-row-top">
            <StreakCard current={streak.current} longest={streak.longest} />
            <WeeklyBars week={week} />
          </div>
          <div className="dash-row dash-row-split">
            <TodayList tasks={todaysTasks} onToggle={toggleTask} />
            <QuickActions />
          </div>
          <div className="dash-row dash-row-split">
            <ConsistencyTrend week={week} />
            <GoalHighlight goal={primaryGoal} />
          </div>
        </div>

        <aside className="dash-side" aria-label="Calendar, activity and highlights">
          <MonthCalendar tasks={tasks} habits={habits} />
          <ActivityFeed items={activity} />
          <MotivationCard />
        </aside>
      </div>
    </div>
  )
}

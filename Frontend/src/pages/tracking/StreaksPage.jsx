import { useMemo } from 'react'
import { Flame, Trophy } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import { useAppData } from '../../context/AppDataContext'
import { TrackingNav } from './DailyTrackingPage'

export default function StreaksPage() {
  const { tasks, habits } = useAppData()
  const stats = useMemo(() => {
    const dayHasCompleted = (date) => tasks.some((task) => task.scheduledDate === date && task.status === 'completed') || habits.some((habit) => (habit.completedDates || []).includes(date))
    let current = 0
    const cursor = new Date()
    while (current < 365) {
      const key = cursor.toISOString().slice(0, 10)
      if (!dayHasCompleted(key)) break
      current += 1
      cursor.setDate(cursor.getDate() - 1)
    }
    let longest = 0
    let run = 0
    for (let index = 364; index >= 0; index -= 1) {
      const date = new Date()
      date.setDate(date.getDate() - index)
      if (dayHasCompleted(date.toISOString().slice(0, 10))) { run += 1; longest = Math.max(longest, run) }
      else run = 0
    }
    return { current, longest }
  }, [tasks, habits])
  const lastDays = Array.from({ length: 28 }, (_, index) => { const date = new Date(); date.setDate(date.getDate() - 27 + index); const key = date.toISOString().slice(0, 10); const count = tasks.filter((task) => task.scheduledDate === key).length; const complete = tasks.filter((task) => task.scheduledDate === key && task.status === 'completed').length; return { key, date, done: (count > 0 && count === complete) || habits.some((habit) => (habit.completedDates || []).includes(key)) } })
  return <><PageHeader eyebrow="EVERY DAY COUNTS" title="Streaks" description="Celebrate the days you show up, even when progress is small." /><TrackingNav /><div className="streak-hero"><div className="streak-flame"><Flame size={31} /></div><span className="eyebrow">YOUR CURRENT STREAK</span><strong>{stats.current}</strong><span>{stats.current === 1 ? 'day in a row' : 'days in a row'}</span><div className="streak-spark">✦</div></div><div className="streak-stats"><div className="panel streak-stat"><span className="streak-stat-icon"><Flame size={19} /></span><span><small>Current streak</small><strong>{stats.current} days</strong></span></div><div className="panel streak-stat"><span className="streak-stat-icon streak-trophy"><Trophy size={19} /></span><span><small>Longest streak</small><strong>{stats.longest} days</strong></span></div></div><section className="panel streak-history"><div className="section-heading"><div><h2>Last 28 days</h2><p>Your daily consistency history</p></div></div><div className="streak-dots">{lastDays.map((item) => <div className="streak-dot-item" key={item.key} title={`${item.key}${item.done ? ' · progress made' : ''}`}><span className={item.done ? 'streak-dot streak-dot-done' : 'streak-dot'} />{item.date.getDate()}</div>)}</div><div className="calendar-legend"><span><i className="legend-done" />Progress made</span><span><i className="legend-empty" />A day to begin again</span></div></section></>
}
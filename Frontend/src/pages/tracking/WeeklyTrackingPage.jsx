import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import { useAppData } from '../../context/AppDataContext'
import { TrackingNav } from './DailyTrackingPage'

export default function WeeklyTrackingPage() {
  const { tasks } = useAppData()
  const [offset, setOffset] = useState(0)
  const days = useMemo(() => {
    const today = new Date()
    today.setDate(today.getDate() + offset * 7)
    const monday = new Date(today)
    monday.setDate(today.getDate() - (today.getDay() + 6) % 7)
    return Array.from({ length: 7 }, (_, index) => { const date = new Date(monday); date.setDate(monday.getDate() + index); return date.toISOString().slice(0, 10) })
  }, [offset])
  const summary = days.map((date) => {
    const items = tasks.filter((task) => task.scheduledDate === date)
    const completed = items.filter((task) => task.status === 'completed').length
    return { date, items, completed, missed: items.filter((task) => task.status === 'missed').length, score: items.length ? Math.round(completed / items.length * 100) : 0 }
  })
  const range = `${new Date(`${days[0]}T12:00:00`).toLocaleDateString('en', { month: 'short', day: 'numeric' })} – ${new Date(`${days[6]}T12:00:00`).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}`
  return <><PageHeader eyebrow="MAKE PROGRESS VISIBLE" title="Weekly tracking" description="A week is made of small moments of showing up." /><TrackingNav /><section className="panel week-panel"><div className="week-heading"><button className="icon-button" aria-label="Previous week" onClick={() => setOffset((value) => value - 1)}><ChevronLeft size={19} /></button><strong>{range}</strong><button className="icon-button" aria-label="Next week" onClick={() => setOffset((value) => value + 1)}><ChevronRight size={19} /></button></div><div className="week-grid">{summary.map((day) => <div className={`week-day${day.date === new Date().toISOString().slice(0, 10) ? ' week-today' : ''}`} key={day.date}><span>{new Date(`${day.date}T12:00:00`).toLocaleDateString('en', { weekday: 'short' })}</span><strong>{new Date(`${day.date}T12:00:00`).getDate()}</strong><div className="week-score-track"><span style={{ height: `${Math.max(day.score, day.items.length ? 5 : 0)}%` }} /></div><b>{day.score}%</b><small>{day.completed} done · {day.missed} missed</small></div>)}</div><div className="week-note">Keep showing up for the days you can. <strong>{summary.reduce((sum, day) => sum + day.completed, 0)} tasks completed this week.</strong></div></section></>
}
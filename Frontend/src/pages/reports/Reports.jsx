import { useMemo, useState } from 'react'
import { ArrowDownToLine } from 'lucide-react'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/layout/PageHeader'
import Button from '../../components/common/Button'
import ConsistencyChart from '../../components/reports/ConsistencyChart'
import CompletionChart from '../../components/reports/CompletionChart'
import CategoryChart from '../../components/reports/CategoryChart'

export default function Reports() {
  const { tasks } = useAppData()
  const [period, setPeriod] = useState('week')
  const today = new Date().toISOString().slice(0, 10)
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - (period === 'month' ? 29 : period === 'week' ? 6 : 0))
  const filtered = tasks.filter((task) => task.scheduledDate >= cutoff.toISOString().slice(0, 10) && task.scheduledDate <= today)
  const completed = filtered.filter((task) => task.status === 'completed').length
  const missed = filtered.filter((task) => task.status === 'missed').length
  const pending = filtered.filter((task) => ['pending', 'in-progress'].includes(task.status)).length
  const percent = filtered.length ? Math.round(completed / filtered.length * 100) : 0
  const trend = useMemo(() => {
    const days = period === 'month' ? 30 : period === 'week' ? 7 : 1
    return Array.from({ length: days }, (_, index) => {
      const date = new Date()
      date.setDate(date.getDate() - days + 1 + index)
      const key = date.toISOString().slice(0, 10)
      const items = tasks.filter((task) => task.scheduledDate === key)
      return { day: days > 7 ? date.getDate().toString() : date.toLocaleDateString('en', { weekday: 'short' }), score: items.length ? Math.round(items.filter((task) => task.status === 'completed').length / items.length * 100) : 0 }
    })
  }, [period, tasks])
  const categories = [...new Set(tasks.map((task) => task.category || 'Personal'))].map((category) => ({ category, completed: tasks.filter((task) => task.category === category && task.status === 'completed').length }))
  const heatmapDays = Array.from({ length: 35 }, (_, index) => { const date = new Date(); date.setDate(date.getDate() - 34 + index); const key = date.toISOString().slice(0, 10); const day = tasks.filter((task) => task.scheduledDate === key); const done = day.filter((task) => task.status === 'completed').length; return { key, date, level: day.length ? done === day.length ? 3 : done ? 2 : 1 : 0 } })
  function exportReport() {
    const rows = [['Title', 'Date', 'Category', 'Priority', 'Status'], ...filtered.map((task) => [task.title, task.scheduledDate, task.category, task.priority, task.status])]
    const csv = rows.map((row) => row.map((cell) => `"${String(cell || '').replaceAll('"', '""')}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    link.download = 'trackwise-report.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }
  return <>
    <PageHeader eyebrow="A LITTLE PERSPECTIVE" title="Reports" description="See the patterns behind your progress and celebrate how far you’ve come." action={<Button variant="secondary" onClick={exportReport}><ArrowDownToLine size={16} /> Export CSV</Button>} />
    <div className="report-period">{['day', 'week', 'month'].map((item) => <button key={item} className={period === item ? 'period-active' : ''} onClick={() => setPeriod(item)}>{item === 'day' ? 'Today' : `This ${item}`}</button>)}</div>
    <div className="report-stat-grid"><div className="report-stat-card"><span>Completion rate</span><strong>{percent}%</strong><small>{completed} of {filtered.length} activities</small></div><div className="report-stat-card"><span>Completed</span><strong>{completed}</strong><small>activities finished</small></div><div className="report-stat-card"><span>Missed</span><strong>{missed}</strong><small>activities missed</small></div><div className="report-stat-card"><span>Still to do</span><strong>{pending}</strong><small>activities pending</small></div></div>
    <div className="reports-grid"><section className="panel report-wide"><div className="section-heading"><div><h2>Consistency trend</h2><p>Your completion rate over time</p></div></div><ConsistencyChart data={trend} /></section><section className="panel"><div className="section-heading"><div><h2>Activity breakdown</h2><p>Completed vs. missed vs. pending</p></div></div><CompletionChart completed={completed} missed={missed} pending={pending} /></section><section className="panel"><div className="section-heading"><div><h2>Category performance</h2><p>Completed tasks by category</p></div></div>{categories.length ? <CategoryChart data={categories} /> : <div className="chart-empty">Add and complete tasks to see category insights.</div>}</section>
    <section className="panel report-wide"><div className="section-heading"><div><h2>Monthly activity</h2><p>Your past 35 days of progress</p></div></div><div className="heatmap">{heatmapDays.map((day) => <span key={day.key} className={`heatmap-cell heatmap-${day.level}`} title={`${day.key}: ${day.level ? 'activity' : 'no activity'}`} />)}</div><div className="calendar-legend"><span>Less</span>{[0, 1, 2, 3].map((level) => <i key={level} className={`heatmap-cell heatmap-${level}`} />)}<span>More</span></div></section></div>
  </>
}
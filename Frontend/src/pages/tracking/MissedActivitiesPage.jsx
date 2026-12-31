import { useState } from 'react'
import { CalendarDays, RotateCcw } from 'lucide-react'
import { toast } from 'react-toastify'
import PageHeader from '../../components/layout/PageHeader'
import { useAppData } from '../../context/AppDataContext'
import { TrackingNav } from './DailyTrackingPage'
import TaskStatusBadge from '../../components/tasks/TaskStatusBadge'

export default function MissedActivitiesPage() {
  const { tasks, update } = useAppData()
  const [selected, setSelected] = useState(null)
  const missed = tasks.filter((task) => task.status === 'missed' || (task.status === 'pending' && task.scheduledDate < new Date().toISOString().slice(0, 10)))
  async function reschedule(task) {
    try {
      await update('tasks', task.id, { status: 'pending', scheduledDate: new Date().toISOString().slice(0, 10) })
      toast.success('Activity moved to today.')
    } catch (error) {
      toast.error(error.message)
    }
  }
  return <><PageHeader eyebrow="A CHANCE TO RESET" title="Missed activities" description="No guilt, just a clear look at what needs your attention." /><TrackingNav /><section className="panel"><div className="section-heading"><div><h2>{missed.length} {missed.length === 1 ? 'activity' : 'activities'} to revisit</h2><p>Update a missed activity or bring it back to your plan.</p></div></div>{missed.length ? <div className="tracking-list">{missed.map((task) => <div className="tracking-row missed-row" key={task.id}><CalendarDays size={17} className="muted-icon" /><div className="tracking-task"><button className="link-button" onClick={() => setSelected(task)}><strong>{task.title}</strong></button><small>{task.scheduledDate ? new Date(`${task.scheduledDate}T12:00:00`).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' }) : 'No date'} · {task.category}</small></div><TaskStatusBadge status={task.status === 'pending' ? 'missed' : task.status} /><button className="button button-small button-secondary" onClick={() => reschedule(task)}><RotateCcw size={14} /> Reschedule</button></div>)}</div> : <div className="empty-state"><div className="empty-state-icon">✓</div><h3>Nothing missed</h3><p>You’re all caught up. Keep taking it one day at a time.</p></div>}</section>{selected && <div className="panel missed-details"><h2>{selected.title}</h2><p>{selected.description || 'No additional details.'}</p><button className="text-action" onClick={() => setSelected(null)}>Close details</button></div>}</>
}
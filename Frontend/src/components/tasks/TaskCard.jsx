import { CalendarDays, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import TaskStatusBadge from './TaskStatusBadge'

export default function TaskCard({ task, onStatus, onEdit, onDelete }) {
  const dateLabel = task.scheduledDate ? new Date(`${task.scheduledDate}T12:00:00`).toLocaleDateString('en', { month: 'short', day: 'numeric' }) : 'No date'
  const missed = task.status === 'missed'
  return <article className={`task-card${task.status === 'completed' ? ' task-card-done' : ''}`}>
    <button className={`task-check${task.status === 'completed' ? ' task-check-checked' : ''}`} disabled={missed} title={missed ? 'Missed tasks cannot change status; reschedule the task instead.' : 'Mark completed'} aria-label={`Mark ${task.title} completed`} onClick={() => onStatus(task.id, task.status === 'completed' ? 'pending' : 'completed')}>{task.status === 'completed' ? '✓' : ''}</button>
    <div className="task-card-main"><div className="task-card-title-row"><h3>{task.title}</h3><TaskStatusBadge status={task.status} /></div><p>{task.description || 'No description added.'}</p><div className="task-meta"><span><CalendarDays size={14} />{dateLabel}{task.scheduledTime ? ` · ${task.scheduledTime}` : ''}</span><span className={`priority priority-${task.priority?.toLowerCase()}`}>{task.priority || 'Medium'} priority</span><span className="category-dot">{task.category || 'Personal'}</span></div></div>
    <div className="task-card-actions"><button className="icon-button" aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}><Pencil size={16} /></button><button className="icon-button danger-hover" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task)}><Trash2 size={16} /></button></div>
    {!missed && <details className="task-more"><summary aria-label="More task actions"><MoreHorizontal size={18} /></summary><div className="task-menu">{['pending', 'in-progress', 'completed', 'missed'].map((status) => <button key={status} onClick={() => onStatus(task.id, status)}>Mark {status.replace('-', ' ')}</button>)}</div></details>}
  </article>
}
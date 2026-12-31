import { CalendarDays, Flame, Pencil, Trash2 } from 'lucide-react'

export default function HabitCard({ habit, onToggle, onEdit, onDelete }) {
  const today = new Date().toISOString().slice(0, 10)
  const checked = (habit.completedDates || []).includes(today)
  const dates = habit.completedDates || []
  const percent = dates.length ? Math.min(100, Math.round(dates.length / 30 * 100)) : 0
  return <article className={`habit-card${!habit.active ? ' habit-inactive' : ''}`}>
    <div className="habit-card-head"><span className="habit-symbol">✳</span><div className="habit-card-actions"><button className="icon-button" aria-label={`Edit ${habit.name}`} onClick={() => onEdit(habit)}><Pencil size={16} /></button><button className="icon-button danger-hover" aria-label={`Delete ${habit.name}`} onClick={() => onDelete(habit)}><Trash2 size={16} /></button></div></div>
    <h3>{habit.name}</h3><p>{habit.description || `${habit.frequency} · ${habit.category}`}</p>
    <div className="habit-progress-label"><span>30-day consistency</span><strong>{percent}%</strong></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
    <div className="habit-card-footer"><span><CalendarDays size={14} />{habit.targetTime || 'Any time'} · {habit.frequency}</span><span><Flame size={14} />{dates.length} day streak</span></div>
    <button className={`habit-check-button${checked ? ' habit-checked' : ''}`} disabled={!habit.active} onClick={() => onToggle(habit, today)}>{checked ? '✓ Completed today' : 'Mark today complete'}</button>
  </article>
}
import HabitCard from './HabitCard'

export default function HabitList({ habits, onToggle, onEdit, onDelete }) {
  if (!habits.length) return <div className="empty-state"><div className="empty-state-icon">✳</div><h3>No habits in this view</h3><p>Create a small routine and let consistency do the rest.</p></div>
  return <div className="habit-grid">{habits.map((habit) => <HabitCard key={habit.id} habit={habit} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />)}</div>
}
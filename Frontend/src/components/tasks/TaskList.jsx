import TaskCard from './TaskCard'

export default function TaskList({ tasks, onStatus, onEdit, onDelete }) {
  if (!tasks.length) return <div className="empty-state"><div className="empty-state-icon">✦</div><h3>No tasks here yet</h3><p>Add a task or adjust your filters to see your plans.</p></div>
  return <div className="task-list">{tasks.map((task) => <TaskCard key={task.id} task={task} onStatus={onStatus} onEdit={onEdit} onDelete={onDelete} />)}</div>
}
const statusLabel = { pending: 'Pending', 'in-progress': 'In progress', completed: 'Completed', missed: 'Missed' }

export default function TaskStatusBadge({ status = 'pending' }) {
  return <span className={`status-badge status-${status}`}>{statusLabel[status] || status}</span>
}
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ListTodo } from 'lucide-react'
import { formatClock } from '../../utils/dashboard'

const STATUS = {
  completed: { label: 'Completed', tone: 'completed' },
  pending: { label: 'Pending', tone: 'pending' },
  'in-progress': { label: 'Pending', tone: 'pending' },
  missed: { label: 'Missed', tone: 'missed' },
}

export default function TodayList({ tasks, onToggle }) {
  const visible = tasks.slice(0, 4)

  return (
    <section className="dash-panel dash-today" aria-labelledby="dash-today-title">
      <div className="dash-panel-head">
        <h2 id="dash-today-title" className="dash-panel-title">
          <span className="dash-title-icon purple" aria-hidden="true"><ListTodo size={17} /></span>
          Today&apos;s Tasks
        </h2>
        <Link className="dash-panel-link" to="/tasks">
          View All <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {visible.length ? (
        <ul className="dash-task-list">
          {visible.map((task) => {
            const done = task.status === 'completed'
            const missed = task.status === 'missed'
            const status = STATUS[task.status] || STATUS.pending
            return (
              <li className="dash-task" key={task.id}>
                <button
                  type="button"
                  className={`dash-check${done ? ' is-done' : ''}`}
                  disabled={missed}
                  aria-label={done ? `Mark ${task.title} as pending` : `Mark ${task.title} as completed`}
                  aria-pressed={done}
                  onClick={() => onToggle(task)}
                >
                  {done && <Check size={13} aria-hidden="true" />}
                </button>
                <span className="dash-task-title">{task.title}</span>
                <span className="dash-task-time">{formatClock(task.scheduledTime)}</span>
                <span className={`dash-status dash-status-${status.tone}`}>{status.label}</span>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="dash-empty">
          <p>Nothing scheduled for today yet.</p>
          <Link to="/tasks">Add a task</Link>
        </div>
      )}

      {tasks.length > visible.length && (
        <p className="dash-more">
          {tasks.length - visible.length} more today in <Link to="/tasks">Tasks</Link>
        </p>
      )}
    </section>
  )
}

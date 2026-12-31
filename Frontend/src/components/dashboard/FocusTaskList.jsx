import { Check, Clock3 } from 'lucide-react'

export default function FocusTaskList({ tasks, onToggle }) {
  return (
    <div className="focus-task-list">
      {tasks.map((task) => (
        <div className={`focus-task${task.done ? ' focus-task-done' : ''}`} key={task.id}>
          <button
            type="button"
            className={`focus-check${task.done ? ' focus-check-done' : ''}`}
            aria-label={task.done ? `Mark "${task.title}" as not done` : `Mark "${task.title}" as done`}
            onClick={() => onToggle(task.id)}
          >
            {task.done && <Check size={13} />}
          </button>
          <div className="focus-task-copy">
            <strong>{task.title}</strong>
            <span><Clock3 size={11} /> {task.time} · {task.category}</span>
          </div>
          <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
        </div>
      ))}
    </div>
  )
}

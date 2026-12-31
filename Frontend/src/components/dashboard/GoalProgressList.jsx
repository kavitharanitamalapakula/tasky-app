import { Target } from 'lucide-react'

export default function GoalProgressList({ goals }) {
  return (
    <div className="goal-progress-list">
      {goals.map((goal) => (
        <div className="goal-progress-item" key={goal.id}>
          <div className="goal-progress-head-row">
            <span className="goal-progress-name"><Target size={13} /> {goal.name}</span>
            <strong>{goal.progress}%</strong>
          </div>
          <div className="progress-track" role="img" aria-label={`${goal.name}: ${goal.progress}% complete`}>
            <span style={{ width: `${goal.progress}%` }} />
          </div>
          <small>{goal.target}</small>
        </div>
      ))}
    </div>
  )
}

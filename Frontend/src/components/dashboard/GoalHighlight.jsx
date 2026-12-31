import { Link } from 'react-router-dom'
import { ArrowRight, Target } from 'lucide-react'

export default function GoalHighlight({ goal }) {
  const progress = Math.max(0, Math.min(100, Math.round(goal?.progress || 0)))
  const targetDate = goal?.targetDate ? new Date(goal.targetDate) : null
  const targetLabel = targetDate && !Number.isNaN(targetDate.getTime())
    ? targetDate.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })
    : ''

  return (
    <section className="dash-panel dash-goal" aria-labelledby="dash-goal-title">
      <h2 id="dash-goal-title" className="dash-panel-title">
        <span className="dash-title-icon red" aria-hidden="true"><Target size={17} /></span>
        Goal Progress
      </h2>

      {goal ? (
        <>
          <div className="dash-goal-body">
            <strong>{goal.title}</strong>
            <span>{goal.description || 'Keep moving toward your goal, one step at a time.'}</span>
          </div>
          <div className="dash-goal-progress">
            <div
              className="dash-goal-track"
              role="progressbar"
              aria-label={`${goal.title} progress`}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <strong>{progress}%</strong>
          </div>
          {targetLabel && (
            <p className="dash-goal-meta">
              {goal.target ? <span>{goal.target}</span> : null}
              <span>Target date · {targetLabel}</span>
            </p>
          )}
        </>
      ) : (
        <div className="dash-empty">
          <p>No goals yet. Set one to track your progress.</p>
          <Link to="/goals">Set a goal</Link>
        </div>
      )}

      <Link className="dash-panel-link dash-goal-link" to="/goals">
        View Details <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </section>
  )
}

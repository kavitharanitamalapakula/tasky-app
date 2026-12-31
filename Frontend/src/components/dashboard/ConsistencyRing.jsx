export default function ConsistencyRing({ score, done, total }) {
  return (
    <article className="dash-ring-card">
      <div
        className="dash-ring"
        style={{ '--progress': `${score}%` }}
        role="img"
        aria-label={`Today's consistency: ${score} percent`}
      >
        <span className="dash-ring-inner" aria-hidden="true">{score}%</span>
      </div>
      <div className="dash-ring-copy">
        <strong>Today&apos;s Consistency</strong>
        <span>{total ? `${done} of ${total} tasks` : 'No tasks scheduled'}</span>
      </div>
    </article>
  )
}

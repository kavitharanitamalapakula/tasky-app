import GoalCard from './GoalCard'

export default function GoalList({ goals, onEdit, onDelete }) {
  if (!goals.length) return <div className="empty-state"><div className="empty-state-icon">◎</div><h3>Make room for a big idea</h3><p>Create a personal goal and turn it into manageable steps.</p></div>
  return <div className="goal-grid">{goals.map((goal) => <GoalCard key={goal.id} goal={goal} onEdit={onEdit} onDelete={onDelete} />)}</div>
}
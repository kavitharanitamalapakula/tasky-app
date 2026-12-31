import JournalCard from './JournalCard'

export default function JournalList({ entries, onEdit, onDelete }) {
  if (!entries.length) return <div className="empty-state"><div className="empty-state-icon">✎</div><h3>Your story starts here</h3><p>Save a thought, a moment, or a lesson from today.</p></div>
  return <div className="journal-grid">{entries.map((entry) => <JournalCard key={entry.id} entry={entry} onEdit={onEdit} onDelete={onDelete} />)}</div>
}
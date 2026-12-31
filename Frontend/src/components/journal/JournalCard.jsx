import { CalendarDays, Pencil, Trash2 } from 'lucide-react'

const moodEmoji = { Great: '☀', Good: '☺', Okay: '◌', Low: '☁', Reflective: '✳' }

export default function JournalCard({ entry, onEdit, onDelete }) {
  return <article className="journal-card"><div className="journal-card-top"><span className="mood-pill">{moodEmoji[entry.mood] || '✳'} {entry.mood}</span><div><button className="icon-button" aria-label="Edit entry" onClick={() => onEdit(entry)}><Pencil size={16} /></button><button className="icon-button danger-hover" aria-label="Delete entry" onClick={() => onDelete(entry)}><Trash2 size={16} /></button></div></div><h3>{entry.title}</h3><p>{entry.body}</p><div className="journal-date"><CalendarDays size={14} />{new Date(`${entry.date}T12:00:00`).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}</div></article>
}
import { useState } from 'react'
import { Check, Plus, Trash2 } from 'lucide-react'

export default function MilestoneList({ milestones = [], onChange }) {
  const [value, setValue] = useState('')
  function add(event) {
    event.preventDefault()
    if (!value.trim()) return
    onChange([...milestones, { key: crypto.randomUUID(), title: value.trim(), completed: false }])
    setValue('')
  }
  return <div className="milestone-list">{milestones.map((milestone) => <div className="milestone" key={milestone.id || milestone.key}><button className={`mini-check${milestone.completed ? ' mini-check-done' : ''}`} aria-label="Toggle milestone" onClick={() => onChange(milestones.map((item) => (item.id || item.key) === (milestone.id || milestone.key) ? { ...item, completed: !item.completed } : item))}>{milestone.completed && <Check size={13} />}</button><span className={milestone.completed ? 'milestone-done' : ''}>{milestone.title}</span><button className="icon-button" aria-label="Remove milestone" onClick={() => onChange(milestones.filter((item) => (item.id || item.key) !== (milestone.id || milestone.key)))}><Trash2 size={14} /></button></div>)}<form className="milestone-add" onSubmit={add}><input className="input" placeholder="Add a milestone…" value={value} onChange={(event) => setValue(event.target.value)} /><button className="icon-button" aria-label="Add milestone"><Plus size={17} /></button></form></div>
}
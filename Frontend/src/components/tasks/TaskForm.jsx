import { useState } from 'react'
import { toast } from 'react-toastify'
import Modal from '../common/Modal'
import Button from '../common/Button'

const initial = { title: '', description: '', category: 'Personal', priority: 'Medium', scheduledDate: new Date().toISOString().slice(0, 10), scheduledTime: '09:00', deadline: '', recurrence: 'One-time', recurrenceEndDate: '', reminder: false, notes: '', status: 'pending' }

export default function TaskForm({ task, onClose, onSave }) {
  const [values, setValues] = useState(task || initial)
  const [error, setError] = useState('')
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }))
  async function submit(event) {
    event.preventDefault()
    if (!values.title.trim()) return setError('Give your task a title.')
    setError('')
    try {
      await onSave({ ...values, title: values.title.trim() })
      toast.success(task ? 'Task updated.' : 'Task added.')
      onClose()
    } catch (saveError) {
      setError(saveError.message)
    }
  }
  return <Modal title={task ? 'Edit task' : 'Add a task'} onClose={onClose} wide>
    <form className="form-grid" onSubmit={submit}>
      <label className="field field-span"><span className="field-label">Task title</span><input className="input" autoFocus value={values.title} onChange={set('title')} placeholder="What would you like to do?" /></label>
      <label className="field field-span"><span className="field-label">Description</span><textarea className="input textarea" value={values.description} onChange={set('description')} placeholder="A little more detail (optional)" rows="2" /></label>
      <label className="field"><span className="field-label">Category</span><select className="input" value={values.category} onChange={set('category')}>{['Personal', 'Work', 'Health', 'Learning', 'Home'].map((option) => <option key={option}>{option}</option>)}</select></label>
      <label className="field"><span className="field-label">Priority</span><select className="input" value={values.priority} onChange={set('priority')}>{['Low', 'Medium', 'High'].map((option) => <option key={option}>{option}</option>)}</select></label>
      <label className="field"><span className="field-label">Scheduled date</span><input className="input" type="date" value={values.scheduledDate} onChange={set('scheduledDate')} /></label>
      <label className="field"><span className="field-label">Time</span><input className="input" type="time" value={values.scheduledTime} onChange={set('scheduledTime')} /></label>
      <label className="field"><span className="field-label">Deadline</span><input className="input" type="date" value={values.deadline} onChange={set('deadline')} /></label>
      <label className="field"><span className="field-label">Repeat</span><select className="input" value={values.recurrence} onChange={set('recurrence')}>{['One-time', 'Daily', 'Weekly', 'Custom'].map((option) => <option key={option}>{option}</option>)}</select></label>
      {values.recurrence !== 'One-time' && <label className="field"><span className="field-label">Repeat until</span><input className="input" type="date" min={values.scheduledDate} value={values.recurrenceEndDate || ''} onChange={set('recurrenceEndDate')} /></label>}
      <label className="field field-span"><span className="field-label">Notes</span><textarea className="input textarea" value={values.notes} onChange={set('notes')} rows="2" placeholder="Anything else to remember?" /></label>
      <label className="check-label field-span"><input type="checkbox" checked={values.reminder} onChange={set('reminder')} /> Remind me about this task</label>
      {error && <div className="auth-error field-span">{error}</div>}
      <div className="form-actions field-span"><Button variant="secondary" type="button" onClick={onClose}>Cancel</Button><Button type="submit">{task ? 'Save changes' : 'Add task'}</Button></div>
    </form>
  </Modal>
}
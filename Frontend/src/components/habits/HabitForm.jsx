import { useState } from 'react'
import { toast } from 'react-toastify'
import Modal from '../common/Modal'
import Button from '../common/Button'

const initial = { name: '', description: '', category: 'Wellness', frequency: 'Daily', weekdays: [], startDate: new Date().toISOString().slice(0, 10), endDate: '', targetTime: '08:00', reminder: false, active: true, completedDates: [] }

export default function HabitForm({ habit, onClose, onSave }) {
  const [values, setValues] = useState(habit || initial)
  const [error, setError] = useState('')
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }))
  async function submit(event) {
    event.preventDefault()
    if (!values.name.trim()) return setError('Give your habit a name.')
    setError('')
    try {
      await onSave({ ...values, name: values.name.trim() })
      toast.success(habit ? 'Habit updated.' : 'Habit added.')
      onClose()
    } catch (saveError) {
      setError(saveError.message)
    }
  }
  return <Modal title={habit ? 'Edit habit' : 'Build a habit'} onClose={onClose}>
    <form className="form-grid" onSubmit={submit}>
      <label className="field field-span"><span className="field-label">Habit name</span><input className="input" value={values.name} onChange={set('name')} placeholder="e.g. Take a morning walk" autoFocus /></label>
      <label className="field field-span"><span className="field-label">Description</span><textarea className="input textarea" rows="2" value={values.description} onChange={set('description')} placeholder="Why is this important to you?" /></label>
      <label className="field"><span className="field-label">Category</span><select className="input" value={values.category} onChange={set('category')}>{['Wellness', 'Learning', 'Fitness', 'Mindfulness', 'Personal'].map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="field"><span className="field-label">Frequency</span><select className="input" value={values.frequency} onChange={set('frequency')}>{['Daily', 'Weekly', 'Custom'].map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="field"><span className="field-label">Start date</span><input className="input" type="date" value={values.startDate} onChange={set('startDate')} /></label>
      <label className="field"><span className="field-label">End date</span><input className="input" type="date" value={values.endDate} onChange={set('endDate')} /></label>
      <label className="field"><span className="field-label">Target time</span><input className="input" type="time" value={values.targetTime} onChange={set('targetTime')} /></label>
      <label className="check-label field-span"><input type="checkbox" checked={values.reminder} onChange={set('reminder')} /> Remind me daily</label>
      {error && <div className="auth-error field-span">{error}</div>}
      <div className="form-actions field-span"><Button variant="secondary" type="button" onClick={onClose}>Cancel</Button><Button type="submit">{habit ? 'Save changes' : 'Add habit'}</Button></div>
    </form>
  </Modal>
}
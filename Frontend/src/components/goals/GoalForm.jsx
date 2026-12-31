import { useState } from 'react'
import { toast } from 'react-toastify'
import Button from '../common/Button'
import Modal from '../common/Modal'

export default function GoalForm({ goal, onClose, onSave }) {
  const [values, setValues] = useState(goal || { title: '', description: '', startDate: new Date().toISOString().slice(0, 10), targetDate: '', target: '', milestones: [] })
  const [error, setError] = useState('')
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }))
  async function submit(event) {
    event.preventDefault()
    if (!values.title.trim()) return setError('Give your goal a title.')
    setError('')
    try {
      await onSave({ ...values, title: values.title.trim() })
      toast.success(goal ? 'Goal updated.' : 'Goal created.')
      onClose()
    } catch (saveError) {
      setError(saveError.message)
    }
  }
  return <Modal title={goal ? 'Edit goal' : 'Create a goal'} onClose={onClose}>
    <form className="form-grid" onSubmit={submit}>
      <label className="field field-span"><span className="field-label">Goal title</span><input className="input" value={values.title} onChange={set('title')} placeholder="What would you like to achieve?" autoFocus /></label>
      <label className="field field-span"><span className="field-label">Description</span><textarea className="input textarea" rows="2" value={values.description} onChange={set('description')} placeholder="Why does this matter to you?" /></label>
      <label className="field"><span className="field-label">Start date</span><input className="input" type="date" value={values.startDate} onChange={set('startDate')} /></label>
      <label className="field"><span className="field-label">Target date</span><input className="input" type="date" value={values.targetDate} onChange={set('targetDate')} /></label>
      <label className="field"><span className="field-label">Measurable target</span><input className="input" value={values.target} onChange={set('target')} placeholder="e.g. Read 12 books" /></label>
      {error && <div className="auth-error field-span">{error}</div>}
      <div className="form-actions field-span"><Button variant="secondary" type="button" onClick={onClose}>Cancel</Button><Button type="submit">{goal ? 'Save changes' : 'Create goal'}</Button></div>
    </form>
  </Modal>
}
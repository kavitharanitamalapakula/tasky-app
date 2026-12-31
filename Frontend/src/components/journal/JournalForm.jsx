import { useState } from 'react'
import { toast } from 'react-toastify'
import Button from '../common/Button'
import Modal from '../common/Modal'

export default function JournalForm({ entry, onClose, onSave }) {
  const [values, setValues] = useState(entry || { title: '', body: '', date: new Date().toISOString().slice(0, 10), mood: 'Good' })
  const [error, setError] = useState('')
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }))
  async function submit(event) {
    event.preventDefault()
    if (!values.title.trim() || !values.body.trim()) return setError('Add a title and a few words to your entry.')
    setError('')
    try {
      await onSave({ ...values, title: values.title.trim(), body: values.body.trim() })
      toast.success(entry ? 'Journal entry updated.' : 'Your reflection has been saved.')
      onClose()
    } catch (saveError) {
      setError(saveError.message)
    }
  }
  return <Modal title={entry ? 'Edit reflection' : 'Write a reflection'} onClose={onClose} wide><form className="form-grid" onSubmit={submit}>
    <label className="field field-span"><span className="field-label">Title</span><input className="input" autoFocus value={values.title} onChange={set('title')} placeholder="A thought worth keeping" /></label>
    <label className="field"><span className="field-label">Date</span><input className="input" type="date" value={values.date} onChange={set('date')} /></label>
    <label className="field"><span className="field-label">Mood</span><select className="input" value={values.mood} onChange={set('mood')}>{['Great', 'Good', 'Okay', 'Low', 'Reflective'].map((mood) => <option key={mood}>{mood}</option>)}</select></label>
    <label className="field field-span"><span className="field-label">Your thoughts</span><textarea className="input textarea" rows="6" value={values.body} onChange={set('body')} placeholder="What’s on your mind today?" /></label>
    {error && <div className="auth-error field-span">{error}</div>}
    <div className="form-actions field-span"><Button variant="secondary" type="button" onClick={onClose}>Cancel</Button><Button type="submit">Save entry</Button></div>
  </form></Modal>
}
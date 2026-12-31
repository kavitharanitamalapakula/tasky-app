import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'
import { AuthFrame } from './Login'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' })
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }))

  async function submit(event) {
    event.preventDefault()
    setError('')
    if (values.name.trim().length < 2) return setError('Enter your name (at least 2 characters).')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return setError('Enter a valid email address.')
    if (values.password.length < 8) return setError('Use a password with at least 8 characters.')
    if (values.password !== values.confirm) return setError('Your passwords do not match.')
    setLoading(true)
    try {
      await register(values)
      toast.success('Your account is ready. Welcome!')
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return <AuthFrame title="Create your account" description="Start building routines that stick, one day at a time."><form className="auth-form" onSubmit={submit} noValidate>
    <label className="field"><span className="field-label">Your name</span><input className="auth-input" autoComplete="name" value={values.name} onChange={set('name')} placeholder="Alex Morgan" /></label>
    <label className="field"><span className="field-label">Email address</span><input className="auth-input" type="email" autoComplete="email" value={values.email} onChange={set('email')} placeholder="you@example.com" /></label>
    <label className="field"><span className="field-label">Password</span><span className="password-wrap"><input className="auth-input" type={visible ? 'text' : 'password'} autoComplete="new-password" value={values.password} onChange={set('password')} placeholder="At least 8 characters" /><button type="button" className="password-toggle" onClick={() => setVisible((value) => !value)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></span></label>
    <label className="field"><span className="field-label">Confirm password</span><input className="auth-input" type={visible ? 'text' : 'password'} autoComplete="new-password" value={values.confirm} onChange={set('confirm')} placeholder="Enter your password again" /></label>
    {error && <div className="auth-error" role="alert">{error}</div>}
    <button className="button button-primary button-full" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
  </form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></AuthFrame>
}
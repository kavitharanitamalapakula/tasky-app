import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BarChart3, CheckCircle2, Eye, EyeOff, Flame, ListTodo, ShieldCheck } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    setError('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Enter a valid email address.')
    if (!password) return setError('Enter your password.')
    setLoading(true)
    try {
      await login({ email, password })
      toast.success('Welcome back!')
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthFrame title="Welcome back" description="Sign in to continue building your streak.">
      <form className="auth-form" onSubmit={submit} noValidate>
        <label className="field">
          <span className="field-label">Email address</span>
          <input className="auth-input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
        </label>
        <label className="field">
          <span className="field-label">Password</span>
          <span className="password-wrap">
            <input className="auth-input" type={visible ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" />
            <button type="button" className="password-toggle" onClick={() => setVisible((value) => !value)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </span>
        </label>
        {error && <div className="auth-error" role="alert">{error}</div>}
        <div className="auth-options">
          <label className="check-label"><input type="checkbox" defaultChecked /> Remember me</label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button className="button button-primary button-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <div className="auth-divider"><span>or</span></div>
      <button type="button" className="google-button" onClick={() => toast.info('Google sign-in can be connected to your authentication provider.')}>
        <span className="google-mark" aria-hidden="true">G</span>
        Continue with Google
      </button>
      <p className="auth-switch">New to MyConsistency? <Link to="/register">Create an account</Link></p>
    </AuthFrame>
  )
}

const highlights = [
  { icon: Flame, title: 'Streak tracking', text: 'Keep your daily momentum visible and motivating.' },
  { icon: BarChart3, title: 'Progress insights', text: 'Weekly reports show exactly where you improve.' },
  { icon: ShieldCheck, title: 'Private by design', text: 'Your goals, habits and notes stay yours alone.' },
]

export function AuthFrame({ title, description, children }) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <section className="auth-main">
          <Link className="auth-brand" to="/login">
            <span className="auth-brand-icon"><ListTodo size={20} /></span>
            <span>MyConsistency</span>
          </Link>
          <div className="auth-content">
            <div className="auth-heading">
              <h1>{title}</h1>
              <p>{description}</p>
            </div>
            {children}
          </div>
          <p className="auth-legal">By signing in you agree to our terms of use and privacy policy.</p>
        </section>
        <aside className="auth-aside" aria-label="MyConsistency highlights">
          <div className="auth-aside-inner">
            <Link className="auth-aside-brand" to="/login"><ListTodo size={18} /> MyConsistency</Link>
            <h2>Small steps, every day, big results.</h2>
            <p>The workspace for your goals, habits, tasks and reflections — all in one calm place.</p>
            <ul className="auth-highlights">
              {highlights.map(({ icon: Icon, title: itemTitle, text }) => (
                <li key={itemTitle}>
                  <span className="auth-highlight-icon"><Icon size={16} /></span>
                  <span><strong>{itemTitle}</strong><small>{text}</small></span>
                </li>
              ))}
            </ul>
            <div className="auth-quote">
              <CheckCircle2 size={15} />
              <span>“A year from now, you’ll wish you had started today.”</span>
            </div>
          </div>
          <div className="auth-aside-cta">
            <span>Ready when you are</span>
            <ArrowRight size={15} />
          </div>
        </aside>
      </div>
    </main>
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, CircleAlert, CircleCheck, Eye, EyeOff, LoaderCircle, Lock, Mail, Sparkles } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'

const weekPreview = [
  { day: 'Monday', label: 'M', fill: 100, tone: 'done' },
  { day: 'Tuesday', label: 'T', fill: 100, tone: 'done' },
  { day: 'Wednesday', label: 'W', fill: 100, tone: 'done' },
  { day: 'Thursday', label: 'T', fill: 100, tone: 'done' },
  { day: 'Friday', label: 'F', fill: 100, tone: 'done' },
  { day: 'Saturday', label: 'S', fill: 55, tone: 'partial' },
  { day: 'Sunday', label: 'S', fill: 0, tone: 'empty', today: true },
]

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
    <AuthFrame title="Welcome back" description="Pick up where you left off — your day is waiting.">
      <form className="auth-form" onSubmit={submit} noValidate>
        <label className="field">
          <span className="field-label">Email</span>
          <span className="auth-control">
            <Mail size={17} aria-hidden="true" />
            <input
              className="auth-input auth-input-icon"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </span>
        </label>
        <label className="field">
          <span className="field-label">Password</span>
          <span className="auth-control password-wrap">
            <Lock size={17} aria-hidden="true" />
            <input
              className="auth-input auth-input-icon"
              type={visible ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setVisible((value) => !value)}
              aria-label={visible ? 'Hide password' : 'Show password'}
            >
              {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
            </button>
          </span>
        </label>
        {error && (
          <div className="auth-error" role="alert">
            <CircleAlert size={17} aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
        <div className="auth-forgot">
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button className="button button-primary button-full" disabled={loading}>
          {loading ? (
            <>
              <LoaderCircle size={18} className="auth-spin" aria-hidden="true" />
              Signing in…
            </>
          ) : (
            <>
              Sign in
              <ArrowRight size={17} aria-hidden="true" />
            </>
          )}
        </button>
      </form>
      <div className="auth-divider">
        <span>Or continue with</span>
      </div>
      <button
        type="button"
        className="google-button"
        onClick={() => toast.info('Google sign-in can be connected to your authentication provider.')}
      >
        <span className="google-mark" aria-hidden="true">G</span>
        Log in with Google
      </button>
      <p className="auth-switch">
        New to MyConsistency? <Link to="/register">Create an account</Link>
      </p>
    </AuthFrame>
  )
}

export function AuthFrame({ title, description, children }) {
  return (
    <main className="auth-shell">
      <aside className="auth-story" aria-label="About MyConsistency">
        <Link className="auth-brand" to="/login">
          <span className="auth-brand-mark" aria-hidden="true"><CircleCheck size={20} /></span>
          <span>MyConsistency</span>
        </Link>

        <div className="auth-story-body">
          <span className="auth-eyebrow"><Sparkles size={14} aria-hidden="true" /> Plan · Track · Grow</span>
          <p className="auth-story-title">Consistency is a quiet kind of progress.</p>
          <p className="auth-story-copy">
            One calm place for your tasks, habits, goals and journal — so the small daily wins
            get the credit they deserve.
          </p>

          <div
            className="auth-ledger"
            role="img"
            aria-label="Example week of consistency tracking: five days complete, one partly done, and today still open."
          >
            <div className="auth-ledger-head">
              <strong>Weekly rhythm</strong>
              <span className="auth-ledger-pill">Daily check-ins</span>
            </div>
            <div className="auth-ledger-days">
              {weekPreview.map(({ day, label, fill, tone, today }) => (
                <span
                  key={day}
                  className={`ledger-day ledger-day-${tone}${today ? ' ledger-day-today' : ''}`}
                >
                  <span className="ledger-day-label">{label}</span>
                  <span className="ledger-bar">
                    <span className="ledger-bar-fill" style={{ '--fill': `${fill}%` }} />
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="auth-story-foot">
          <span><CircleCheck size={14} aria-hidden="true" /> Daily check-ins</span>
          <span><CircleCheck size={14} aria-hidden="true" /> Streaks &amp; reports</span>
          <span><CircleCheck size={14} aria-hidden="true" /> Goals, habits &amp; journal</span>
        </p>
      </aside>

      <section className="auth-panel">
        <div className="auth-panel-inner">
          <div className="auth-mobile-brand">
            <span className="auth-brand-mark" aria-hidden="true"><CircleCheck size={18} /></span>
            <span>MyConsistency</span>
          </div>
          <div className="auth-heading">
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          {children}
        </div>
      </section>
    </main>
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ListTodo } from 'lucide-react'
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
    <AuthFrame title="Welcome Back!" description="Please enter login details below">
      <form className="auth-form" onSubmit={submit} noValidate>
        <label className="field"><span className="field-label">Email</span><input className="auth-input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter the email" /></label>
        <label className="field"><span className="field-label">Password</span><span className="password-wrap"><input className="auth-input" type={visible ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter the Password" /><button type="button" className="password-toggle" onClick={() => setVisible((value) => !value)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></span></label>
        {error && <div className="auth-error" role="alert">{error}</div>}
        <div className="auth-forgot"><Link to="/forgot-password">Forgot password?</Link></div>
        <button className="button button-primary button-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <div className="auth-divider"><span>Or continue</span></div>
      <button type="button" className="google-button" onClick={() => toast.info('Google sign-in can be connected to your authentication provider.')}>
        <span className="google-mark" aria-hidden="true">G</span>
        Log in with Google
      </button>
      <p className="auth-switch">Don't have an account? <Link to="/register">Sign Up</Link></p>
    </AuthFrame>
  )
}

export function AuthFrame({ title, description, children }) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <section className="auth-main">
          <Link className="auth-brand" to="/login"><span className="auth-brand-icon"><ListTodo size={25} /></span><span>Tasky</span></Link>
          <div className="auth-mobile-brand"><span className="auth-brand-icon"><ListTodo size={22} /></span><span>Tasky</span></div>
          <div className="auth-content">
            <div className="auth-heading"><h1>{title}</h1><p>{description}</p></div>
            {children}
          </div>
        </section>
        <aside className="auth-aside" aria-label="Tasky productivity preview">
          <div className="auth-illustration">
            <div className="floating-check floating-check-one"><span>✓</span></div>
            <div className="floating-check floating-check-two"><span>✓</span></div>
            <div className="floating-check floating-check-three"><span>✓</span></div>
            <svg className="tasky-people" viewBox="0 0 360 290" role="img" aria-label="People organizing tasks">
              <g fill="none" stroke="#202334" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="124" cy="68" r="38" fill="#eef0ff"/>
                <path d="M111 64c5 11 20 11 27 0M117 48v6M141 48v6"/>
                <path d="M143 91c20 10 31 23 41 46M88 111c-20 24-29 57-36 88"/>
                <path d="M126 105c-8 48-4 100 8 153M128 140c28 3 53 13 75 29"/>
                <path d="M134 258c-24 0-43 2-57 9M134 258c15 0 33 3 48 9"/>
                <rect x="194" y="36" width="108" height="196" rx="5" fill="#fff" stroke="#7f72df"/>
                <rect x="205" y="47" width="85" height="174" rx="3" fill="#ffd67a"/>
                <path d="M223 49v-12h49v12M220 70h52M220 98h52M220 126h52M220 154h52M220 182h52M220 210h36"/>
                <g stroke="#29304e" strokeWidth="2">
                  <rect x="227" y="85" width="12" height="12"/><path d="M230 91l4 4 8-10"/>
                  <rect x="227" y="113" width="12" height="12"/><path d="M230 119l4 4 8-10"/>
                  <rect x="227" y="141" width="12" height="12"/>
                  <rect x="227" y="169" width="12" height="12"/>
                  <rect x="227" y="197" width="12" height="12"/>
                </g>
              </g>
              <circle cx="294" cy="44" r="13" fill="#252c45"/><path d="M290 44l3 3 7-8" fill="none" stroke="#fff" strokeWidth="3"/>
            </svg>
            <div className="auth-checklist">
              <div className="auth-checklist-lines"><span/><span/><span/><span/></div>
              <div className="auth-checklist-list">
                <span><i>✓</i></span><span><i>✓</i></span><span><i>✓</i></span><span><i>✓</i></span>
              </div>
              <div className="auth-person">
                <span className="person-head"/><span className="person-body"/><span className="person-leg person-leg-one"/><span className="person-leg person-leg-two"/>
              </div>
            </div>
          </div>
          <p>Manage your tasks in a easy and more efficient way with Tasky...</p>
          <div className="auth-carousel-dots"><span/><span/><span/></div>
        </aside>
      </div>
    </main>
  )
}
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'
import { AuthFrame } from './Login'

export default function ForgotPassword() {
  const { requestPasswordReset, resetPassword } = useAuth()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    if (token) {
      if (password.length < 8) return setError('Use a password with at least 8 characters.')
      if (password !== confirm) return setError('Your passwords do not match.')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Enter a valid email address.')
    setLoading(true)
    try {
      if (token) await resetPassword(token, password)
      else await requestPasswordReset(email)
      setSent(true)
      toast.success(token ? 'Your password has been updated.' : 'If your account exists, reset instructions are on the way.')
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return <AuthFrame title={sent ? token ? 'Password updated' : 'Check your email' : token ? 'Choose a new password' : 'Reset your password'} description={sent ? token ? 'You can now sign in with your new password.' : 'If your email is registered, you will receive reset instructions.' : token ? 'Choose a new password for your account.' : 'Enter your email and we will send reset instructions.'}>
    {sent ? <div className="reset-success"><div className="success-mark">✓</div><p>{token ? 'Your password has been updated.' : 'If the account exists, reset instructions have been sent.'}</p><Link className="button button-primary button-full" to="/login">Back to sign in</Link></div> : <form className="auth-form" onSubmit={submit} noValidate>
      {!token && <label className="field"><span className="field-label">Email address</span><input className="auth-input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>}
      {token && <><label className="field"><span className="field-label">New password</span><input className="auth-input" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" /></label>
      <label className="field"><span className="field-label">Confirm new password</span><input className="auth-input" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} placeholder="Enter it again" /></label></>}
      {error && <div className="auth-error" role="alert">{error}</div>}
      <button className="button button-primary button-full" disabled={loading}>{loading ? 'Please wait…' : token ? 'Update password' : 'Send reset instructions'}</button>
    </form>}
    <p className="auth-switch"><Link to="/login">← Back to sign in</Link></p>
  </AuthFrame>
}
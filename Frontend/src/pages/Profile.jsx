import { useState } from 'react'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/layout/PageHeader'
import Button from '../components/common/Button'

export default function Profile() {
  const { user, updateProfile, changePassword } = useAuth()
  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '' })
  const [password, setPassword] = useState({ currentPassword: '', newPassword: '', confirm: '' })
  const [error, setError] = useState('')
  async function saveProfile(event) {
    event.preventDefault()
    if (profile.name.trim().length < 2) return setError('Name must contain at least 2 characters.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) return setError('Enter a valid email address.')
    try { await updateProfile({ name: profile.name.trim(), email: profile.email.trim().toLowerCase() }); setError(''); toast.success('Profile updated.') } catch (err) { setError(err.message); toast.error(err.message) }
  }
  async function savePassword(event) {
    event.preventDefault()
    if (password.newPassword.length < 8) return setError('Your new password must be at least 8 characters.')
    if (password.newPassword !== password.confirm) return setError('Your new passwords do not match.')
    try { await changePassword(password); setPassword({ currentPassword: '', newPassword: '', confirm: '' }); setError(''); toast.success('Password changed. Please sign in again.') } catch (err) { setError(err.message); toast.error(err.message) }
  }
  return <><PageHeader eyebrow="YOUR ACCOUNT" title="Profile" description="Keep your personal details up to date." /><div className="settings-layout"><section className="panel settings-panel"><div className="settings-panel-heading"><span className="avatar profile-avatar-large">{user?.name?.charAt(0)?.toUpperCase()}</span><div><h2>Personal information</h2><p>Update your name and email address.</p></div></div><form className="form-grid" onSubmit={saveProfile}><label className="field field-span"><span className="field-label">Full name</span><input className="input" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></label><label className="field field-span"><span className="field-label">Email address</span><input className="input" type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} /></label>{error && <div className="auth-error field-span">{error}</div>}<div className="form-actions field-span"><Button>Save profile</Button></div></form></section><section className="panel settings-panel"><div className="settings-panel-heading"><div><h2>Change password</h2><p>Choose a password you haven’t used before.</p></div></div><form className="form-grid" onSubmit={savePassword}><label className="field field-span"><span className="field-label">Current password</span><input className="input" type="password" autoComplete="current-password" value={password.currentPassword} onChange={(event) => setPassword({ ...password, currentPassword: event.target.value })} /></label><label className="field field-span"><span className="field-label">New password</span><input className="input" type="password" autoComplete="new-password" value={password.newPassword} onChange={(event) => setPassword({ ...password, newPassword: event.target.value })} /></label><label className="field field-span"><span className="field-label">Confirm new password</span><input className="input" type="password" autoComplete="new-password" value={password.confirm} onChange={(event) => setPassword({ ...password, confirm: event.target.value })} /></label>{error && <div className="auth-error field-span">{error}</div>}<div className="form-actions field-span"><Button variant="secondary">Update password</Button></div></form></section></div></>
}
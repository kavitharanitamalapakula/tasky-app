import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function PublicRoute() {
  const { user, loading, sessionError } = useAuth()
  if (loading) return <div className="auth-error" role="status">Checking your session…</div>
  return user ? <Navigate to="/" replace /> : <>{sessionError && <div className="auth-error" role="alert">{sessionError}</div>}<Outlet /></>
}
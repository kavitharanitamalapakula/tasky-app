import { LogOut, Menu, Moon, Search, Sun, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import NotificationBell from '../notifications/NotificationBell'

export default function Navbar({ onMenu }) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  async function signOut() {
    try {
      await logout()
    } catch (error) {
      toast.error(error.message)
    }
  }
  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenu} aria-label="Open navigation"><Menu size={20} /></button>
      <label className="topbar-search"><Search size={16} /><input aria-label="Search tasks and habits" placeholder="Search tasks, habits..." /></label>
      <div className="topbar-actions">
        <NotificationBell />
        <button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}</button>
        <Link className="profile-chip" to="/profile"><span className="avatar">{user?.name?.charAt(0)?.toUpperCase() || <UserRound size={16} />}</span><span className="profile-name">{user?.name || 'My profile'}</span></Link>
        <button className="icon-button logout-button" onClick={signOut} aria-label="Log out" title="Log out"><LogOut size={18} /></button>
      </div>
    </header>
  )
}
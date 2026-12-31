import { ChevronDown, LogOut, Menu, Moon, Search, Sun, UserRound } from 'lucide-react'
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
      <button type="button" className="icon-button menu-button" onClick={onMenu} aria-label="Open navigation">
        <Menu size={20} aria-hidden="true" />
      </button>

      <label className="topbar-search">
        <Search size={16} aria-hidden="true" />
        <input aria-label="Search tasks and habits" placeholder="Search tasks, habits..." />
      </label>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
        </button>
        <NotificationBell />
        <Link className="profile-chip" to="/profile">
          <span className="avatar" aria-hidden="true">
            {user?.name?.charAt(0)?.toUpperCase() || <UserRound size={16} />}
          </span>
          <span className="profile-name">{user?.name || 'My profile'}</span>
          <ChevronDown className="profile-chevron" size={15} aria-hidden="true" />
        </Link>
        <button type="button" className="icon-button logout-button" onClick={signOut} aria-label="Log out" title="Log out">
          <LogOut size={18} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}

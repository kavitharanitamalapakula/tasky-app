import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarCheck,
  ChevronDown,
  CircleCheck,
  Heart,
  History,
  LayoutDashboard,
  Repeat,
  Settings,
  SquareCheck,
  Trophy,
  UserRound,
  X,
} from 'lucide-react'

const primaryLinks = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard, end: true },
  { label: 'My Profile', path: '/profile', icon: UserRound },
]

const activityLinks = [
  { label: 'Tasks', path: '/tasks', icon: SquareCheck },
  { label: 'Habits', path: '/habits', icon: Repeat },
  { label: 'Daily Tracking', path: '/tracking/daily', icon: CalendarCheck },
]

const secondaryLinks = [
  { label: 'Goals', path: '/goals', icon: Trophy },
  { label: 'Reports & Analytics', path: '/reports', icon: BarChart3 },
  { label: 'Activity History', path: '/tracking/monthly', icon: History },
  { label: 'Journal', path: '/journal', icon: BookOpen },
  { label: 'Notifications', path: '/settings/reminders', icon: Bell },
  { label: 'Settings', path: '/settings', icon: Settings },
]

function linkClass({ isActive }) {
  return `nav-link${isActive ? ' nav-link-active' : ''}`
}

export default function Sidebar({ mobileOpen, onClose }) {
  const { pathname } = useLocation()
  const activityActive = activityLinks.some((item) => pathname.startsWith(item.path))
  const [activitiesOpen, setActivitiesOpen] = useState(true)
  const [wasActivityActive, setWasActivityActive] = useState(activityActive)

  // Re-open the group when the user lands on one of its pages.
  if (activityActive !== wasActivityActive) {
    setWasActivityActive(activityActive)
    if (activityActive) setActivitiesOpen(true)
  }

  return (
    <>
      {mobileOpen && <button type="button" className="mobile-scrim" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar${mobileOpen ? ' sidebar-mobile-open' : ''}`}>
        <div className="brand-row">
          <span className="brand-mark" aria-hidden="true"><CircleCheck size={24} /></span>
          <div className="brand-copy">
            <span className="brand-name">MyConsistency</span>
            <small>Plan • Track • Grow</small>
          </div>
          <button type="button" className="icon-button sidebar-close" aria-label="Close menu" onClick={onClose}>
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {primaryLinks.map(({ label, path, icon: Icon, end }) => (
            <NavLink key={path} to={path} end={end} onClick={onClose} className={linkClass}>
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}

          <div className={`nav-group${activitiesOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="nav-link nav-group-toggle"
              aria-expanded={activitiesOpen}
              onClick={() => setActivitiesOpen((value) => !value)}
            >
              <CalendarCheck size={18} aria-hidden="true" />
              <span>My Activities</span>
              <ChevronDown className="nav-group-chevron" size={15} aria-hidden="true" />
            </button>
            {activitiesOpen && (
              <div className="nav-children">
                {activityLinks.map(({ label, path, icon: Icon }) => (
                  <NavLink key={path} to={path} onClick={onClose} className={linkClass}>
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {secondaryLinks.map(({ label, path, icon: Icon }) => (
            <NavLink key={path} to={path} onClick={onClose} className={linkClass}>
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-note">
          <span className="sidebar-note-art" aria-hidden="true" />
          <strong>You&apos;re doing great!</strong>
          <small>Keep going...</small>
          <Heart className="sidebar-note-heart" size={16} aria-hidden="true" />
        </div>
      </aside>
    </>
  )
}

import { NavLink } from 'react-router-dom'
import { BarChart3, BookOpen, CalendarDays, CheckSquare, ChevronLeft, Flame, LayoutDashboard, Settings, Sparkles, Target, X, CircleCheck } from 'lucide-react'

const links = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Tasks', path: '/tasks', icon: CheckSquare },
  { label: 'Habits', path: '/habits', icon: Sparkles },
  { label: 'Tracking', path: '/tracking/daily', icon: CalendarDays },
  { label: 'Goals', path: '/goals', icon: Target },
  { label: 'Reports', path: '/reports', icon: BarChart3 },
  { label: 'Journal', path: '/journal', icon: BookOpen },
]

export default function Sidebar({ collapsed, onToggle, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar${collapsed ? ' sidebar-collapsed' : ''}${mobileOpen ? ' sidebar-mobile-open' : ''}`}>
        <div className="brand-row"><div className="brand-mark"><CircleCheck size={23} /></div><div className="brand-copy"><span className="brand-name">MyConsistency</span><small>Plan • Track • Grow</small></div><button className="icon-button sidebar-close" aria-label="Close menu" onClick={onClose}><X size={19} /></button></div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {links.map(({ label, path, icon: Icon }) => <NavLink key={path} to={path} end={path === '/'} onClick={onClose} title={collapsed ? label : undefined} className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`}><Icon size={18} /><span>{label}</span></NavLink>)}
        </nav>
        <div className="sidebar-bottom">
          <NavLink to="/tracking/streaks" className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`} onClick={onClose}><Flame size={18} /><span>Streaks</span></NavLink>
          <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`} onClick={onClose}><Settings size={18} /><span>Settings</span></NavLink>
          <button className="collapse-button" onClick={onToggle}><ChevronLeft size={17} /><span>Collapse sidebar</span></button>
        </div>
        <div className="sidebar-note"><span className="note-icon"><Sparkles size={16} /></span><strong>Make today count</strong><small>Progress is built one day at a time.</small></div>
      </aside>
    </>
  )
}
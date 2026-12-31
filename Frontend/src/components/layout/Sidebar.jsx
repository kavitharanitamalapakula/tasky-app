import { NavLink } from 'react-router-dom'
import { BarChart3, BookOpen, CalendarDays, CalendarRange, CalendarCheck, CheckSquare, ChevronLeft, Flame, LayoutDashboard, Notebook, Settings, Sparkles, Target, X, CircleCheck } from 'lucide-react'

const mainLinks = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'My Tasks', path: '/tasks', icon: CheckSquare },
  { label: 'My Habits', path: '/habits', icon: Sparkles },
]

const trackingLinks = [
  { label: 'Daily Tracking', path: '/tracking/daily', icon: CalendarDays },
  { label: 'Weekly Progress', path: '/tracking/weekly', icon: CalendarRange },
  { label: 'Monthly Progress', path: '/tracking/monthly', icon: CalendarCheck },
  { label: 'My Streaks', path: '/tracking/streaks', icon: Flame },
]

const growthLinks = [
  { label: 'My Goals', path: '/goals', icon: Target },
  { label: 'Reports', path: '/reports', icon: BarChart3 },
  { label: 'My Journal', path: '/journal', icon: BookOpen },
]

function NavGroup({ label, links, collapsed, onClose }) {
  return <>
    <div className="sidebar-label">{label}</div>
    <nav className="sidebar-nav">
      {links.map(({ label: linkLabel, path, icon: Icon }) => <NavLink key={path} to={path} end={path === '/'} onClick={onClose} title={collapsed ? linkLabel : undefined} className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`}><Icon size={18} /><span>{linkLabel}</span></NavLink>)}
    </nav>
  </>
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar${collapsed ? ' sidebar-collapsed' : ''}${mobileOpen ? ' sidebar-mobile-open' : ''}`}>
        <div className="brand-row"><div className="brand-mark"><CircleCheck size={23} /></div><div className="brand-copy"><span className="brand-name">MyConsistency</span><small>My daily companion</small></div><button className="icon-button sidebar-close" aria-label="Close menu" onClick={onClose}><X size={19} /></button></div>
        <NavGroup label="MY SPACE" links={mainLinks} collapsed={collapsed} onClose={onClose} />
        <NavGroup label="MY PROGRESS" links={trackingLinks} collapsed={collapsed} onClose={onClose} />
        <NavGroup label="MY GROWTH" links={growthLinks} collapsed={collapsed} onClose={onClose} />
        <div className="sidebar-bottom">
          <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`} onClick={onClose}><Settings size={18} /><span>Settings</span></NavLink>
          <button className="collapse-button" onClick={onToggle}><ChevronLeft size={17} /><span>Collapse sidebar</span></button>
        </div>
        <div className="sidebar-note"><span className="note-icon"><Notebook size={16} /></span><strong>Make today count</strong><small>Progress is built one day at a time.</small></div>
      </aside>
    </>
  )
}

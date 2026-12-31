import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import Footer from './Footer'
import { useAppData } from '../../context/AppDataContext'

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { loading, error, reload } = useAppData()
  return (
    <div className={`app-shell${collapsed ? ' app-shell-collapsed' : ''}`}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="main-column"><Navbar onMenu={() => setMobileOpen(true)} /><main className={`main-content${pathname === '/' ? ' main-content-dashboard' : ''}`}>{loading ? <div role="status">Loading your saved data…</div> : <>{error && <div className="auth-error" role="alert">{error} <button className="text-action" onClick={reload}>Retry</button></div>}<Outlet /></>}</main><Footer /></div>
    </div>
  )
}
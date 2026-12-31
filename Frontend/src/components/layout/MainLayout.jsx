import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import Footer from './Footer'
import { useAppData } from '../../context/AppDataContext'

export default function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { loading, error, reload } = useAppData()
  const isDashboard = pathname === '/'

  return (
    <div className="app-shell">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="main-column">
        <Navbar onMenu={() => setMobileOpen(true)} />
        <main className={`main-content${isDashboard ? ' main-content-dashboard' : ''}`}>
          {loading ? (
            <div role="status">Loading your saved data…</div>
          ) : (
            <>
              {error && (
                <div className="auth-error" role="alert">
                  {error} <button type="button" className="text-action" onClick={reload}>Retry</button>
                </div>
              )}
              <Outlet />
            </>
          )}
        </main>
        {!isDashboard && <Footer />}
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function StatTiles({ stats }) {
  return (
    <>
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <Link key={label} to="/tasks" className={`dash-kpi-card tone-${tone}`}>
          <span className="dash-kpi-icon" aria-hidden="true"><Icon size={22} /></span>
          <span className="dash-kpi-copy">
            <strong>{value}</strong>
            <span>{label}</span>
          </span>
          <ChevronRight className="dash-kpi-arrow" size={16} aria-hidden="true" />
        </Link>
      ))}
    </>
  )
}

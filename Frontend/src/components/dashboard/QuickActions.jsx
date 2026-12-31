import { Link } from 'react-router-dom'
import { ChartColumn, ClipboardList, Repeat, Trophy, Zap } from 'lucide-react'

const ACTIONS = [
  { label: 'Add Task', to: '/tasks', icon: ClipboardList, tone: 'purple' },
  { label: 'Add Habit', to: '/habits', icon: Repeat, tone: 'green' },
  { label: 'Set Goal', to: '/goals', icon: Trophy, tone: 'amber' },
  { label: 'View Reports', to: '/reports', icon: ChartColumn, tone: 'blue' },
]

export default function QuickActions() {
  return (
    <section className="dash-panel dash-quick" aria-labelledby="dash-quick-title">
      <h2 id="dash-quick-title" className="dash-panel-title">
        <span className="dash-title-icon blue" aria-hidden="true"><Zap size={17} /></span>
        Quick Actions
      </h2>
      <ul className="dash-quick-grid">
        {ACTIONS.map(({ label, to, icon: Icon, tone }) => (
          <li key={label}>
            <Link to={to} className={`dash-quick-tile tone-${tone}`}>
              <span className="dash-quick-icon" aria-hidden="true"><Icon size={21} /></span>
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CircleCheck, Clock, Trophy } from 'lucide-react'
import { relativeTime } from '../../utils/dashboard'

const ICONS = { task: CircleCheck, goal: Trophy, journal: BookOpen }
const TONES = { task: 'green', goal: 'amber', journal: 'blue' }

export default function ActivityFeed({ items }) {
  return (
    <section className="dash-panel dash-activity" aria-labelledby="dash-activity-title">
      <div className="dash-panel-head">
        <h2 id="dash-activity-title" className="dash-panel-title">
          <span className="dash-title-icon purple" aria-hidden="true"><Clock size={17} /></span>
          Recent Activity
        </h2>
        <Link className="dash-panel-link" to="/tracking/monthly">
          View All <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {items.length ? (
        <ul className="dash-activity-list">
          {items.map((item) => {
            const Icon = ICONS[item.type] || CircleCheck
            return (
              <li key={item.id}>
                <span className={`dash-activity-icon tone-${TONES[item.type] || 'green'}`} aria-hidden="true">
                  <Icon size={17} />
                </span>
                <span className="dash-activity-copy">
                  <strong>{item.text}</strong>
                  <small>{relativeTime(item.at)}</small>
                </span>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="dash-empty-line">Your recent activity will show up here.</p>
      )}
    </section>
  )
}

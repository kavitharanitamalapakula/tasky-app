import { BarChart3 } from 'lucide-react'

function toneFor(day) {
  if (!day.total || day.value === 0) return 'empty'
  if (day.value >= 75) return 'high'
  if (day.value >= 50) return 'mid'
  return 'low'
}

export default function WeeklyBars({ week }) {
  return (
    <section className="dash-panel dash-weekly" aria-labelledby="dash-weekly-title">
      <div className="dash-panel-head">
        <h2 id="dash-weekly-title" className="dash-panel-title">
          <span className="dash-title-icon purple" aria-hidden="true"><BarChart3 size={17} /></span>
          Weekly Progress
        </h2>
        <span className="dash-pill">This Week</span>
      </div>
      <ol className="dash-bars">
        {week.map((day) => {
          const tone = toneFor(day)
          const height = day.total && day.value > 0 ? Math.max(day.value, 10) : 12
          return (
            <li key={day.key} className={`dash-bar-day${day.isToday ? ' is-today' : ''}`}>
              <span className="dash-bar-track" aria-hidden="true">
                <span className={`dash-bar-fill tone-${tone}`} style={{ height: `${height}%` }} />
              </span>
              <span className="dash-bar-name">{day.weekday}</span>
              <small>{day.total ? `${day.value}%` : '—'}</small>
              <span className="visually-hidden">
                {day.total ? `${day.done} of ${day.total} tasks completed` : 'No tasks scheduled'}
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

import { Flame, Trophy } from 'lucide-react'

export default function StreakCard({ current, longest }) {
  return (
    <section className="dash-panel dash-streak" aria-labelledby="dash-streak-title">
      <h2 id="dash-streak-title" className="dash-panel-title">
        <span className="dash-title-icon flame" aria-hidden="true"><Flame size={17} /></span>
        Your Streak
      </h2>
      <div className="dash-streak-body">
        <div className="dash-streak-block">
          <strong>{current} <small>Days</small></strong>
          <span>Current Streak</span>
        </div>
        <div className="dash-streak-divider" aria-hidden="true" />
        <div className="dash-streak-block">
          <span className="dash-streak-trophy" aria-hidden="true"><Trophy size={22} /></span>
          <strong>{longest} <small>Days</small></strong>
          <span>Longest Streak</span>
        </div>
      </div>
    </section>
  )
}

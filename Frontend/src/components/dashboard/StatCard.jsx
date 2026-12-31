import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export default function StatCard({ icon: Icon, label, value, delta, trend = 'up' }) {
  const TrendIcon = trend === 'up' ? ArrowUpRight : ArrowDownRight
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-icon"><Icon size={17} /></span>
        <span className={`stat-trend stat-trend-${trend}`}><TrendIcon size={12} /> {trend === 'up' ? 'up' : 'down'}</span>
      </div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-label">{label}</span>
      <small className="stat-delta">{delta}</small>
    </article>
  )
}

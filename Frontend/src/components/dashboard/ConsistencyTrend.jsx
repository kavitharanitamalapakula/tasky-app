import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function TrendDot({ cx, cy, index, payload, highlightIndex }) {
  if (cx == null || cy == null || cy === 0) return null
  const highlight = index === highlightIndex
  const labelY = Math.max(cy - 30, 14)
  const labelX = index >= 5 ? cx - 22 : index === 0 ? cx + 22 : cx
  return (
    <g>
      <circle cx={cx} cy={cy} r={highlight ? 4.5 : 4} fill="var(--surface)" stroke="var(--accent)" strokeWidth={2.5} />
      {highlight && (
        <g transform={`translate(${labelX}, ${labelY})`}>
          <rect x={-22} y={-12} width={44} height={22} rx={11} fill="var(--accent)" />
          <text x={0} y={3} textAnchor="middle" fill="#ffffff" fontSize={11} fontWeight={700}>
            {`${Math.round(payload?.value ?? 0)}%`}
          </text>
        </g>
      )}
    </g>
  )
}

export default function ConsistencyTrend({ week }) {
  const data = week.map((day) => ({
    day: day.weekday,
    value: day.value,
    hasData: day.total > 0,
    isToday: day.isToday,
  }))
  const todayIndex = data.findIndex((item) => item.isToday)
  const lastWithData = data.reduce((found, item, index) => (item.hasData ? index : found), -1)
  const highlightIndex = todayIndex >= 0 ? todayIndex : lastWithData

  return (
    <section className="dash-panel dash-trend" aria-labelledby="dash-trend-title">
      <h2 id="dash-trend-title" className="dash-panel-title">Your Consistency Overview</h2>
      <div className="dash-trend-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 36, right: 14, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 5" vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              dy={8}
              tick={{ fill: 'var(--muted)', fontSize: 11 }}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}%`}
              tick={{ fill: 'var(--muted)', fontSize: 11 }}
            />
            <Tooltip
              cursor={{ stroke: 'var(--border)', strokeWidth: 1 }}
              formatter={(value) => [`${value}%`, 'Completion']}
              contentStyle={{
                borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'var(--surface)',
                boxShadow: 'var(--shadow)',
                fontSize: 12,
              }}
              labelStyle={{ color: 'var(--text)', fontWeight: 600 }}
              itemStyle={{ color: 'var(--accent-dark)' }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--accent)"
              strokeWidth={2.5}
              dot={(props) => <TrendDot key={props.index} {...props} highlightIndex={highlightIndex} />}
              activeDot={{ r: 5, fill: 'var(--accent)', stroke: 'var(--surface)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

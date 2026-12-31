import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export default function ConsistencyChart({ data }) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 6, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="consistencyFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7161d4" stopOpacity={0.22} />
              <stop offset="95%" stopColor="#7161d4" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 6" vertical={false} stroke="var(--border)" />
          <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
          <YAxis domain={[0, 100]} ticks={[0, 50, 100]} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} tickFormatter={(value) => `${value}%`} />
          <Tooltip
            formatter={(value) => [`${value}%`, 'Consistency']}
            contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 12 }}
          />
          <Area type="monotone" dataKey="value" stroke="#7161d4" strokeWidth={2.5} fill="url(#consistencyFill)" activeDot={{ r: 4 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

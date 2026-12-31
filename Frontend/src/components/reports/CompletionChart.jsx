import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

export default function CompletionChart({ completed = 0, missed = 0, pending = 0 }) {
  const data = [{ name: 'Completed', value: completed, color: '#50a988' }, { name: 'Missed', value: missed, color: '#dc8282' }, { name: 'Pending', value: pending, color: '#e6b955' }]
  return <div className="completion-chart-wrap"><ResponsiveContainer width="100%" height={180}><PieChart><Pie data={data} dataKey="value" innerRadius={52} outerRadius={72} paddingAngle={3} stroke="none">{data.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface)' }} /></PieChart></ResponsiveContainer><div className="chart-legend">{data.map((item) => <span key={item.name}><i style={{ background: item.color }} />{item.name}<strong>{item.value}</strong></span>)}</div></div>
}
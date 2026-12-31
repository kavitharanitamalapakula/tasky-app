import { useMemo, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { buildDayStatus, buildHabitDates, dateKey, statusForDay } from '../../utils/dashboard'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const LEGEND = [
  { tone: 'all', label: 'All Done' },
  { tone: 'partial', label: 'Partial' },
  { tone: 'missed', label: 'Missed' },
  { tone: 'none', label: 'No Data' },
]
const STATUS_TEXT = {
  all: 'all tasks done',
  partial: 'partially done',
  missed: 'missed',
  none: 'no data',
}

export default function MonthCalendar({ tasks, habits }) {
  const todayKey = dateKey(new Date())
  const [month, setMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })

  const statusMap = useMemo(() => buildDayStatus(tasks), [tasks])
  const habitDates = useMemo(() => buildHabitDates(habits), [habits])

  const cells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1)
    const offset = first.getDay()
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    const total = Math.ceil((offset + daysInMonth) / 7) * 7
    return Array.from({ length: total }, (_, index) => {
      const date = new Date(month.getFullYear(), month.getMonth(), index - offset + 1)
      return {
        key: dateKey(date),
        day: date.getDate(),
        inMonth: date.getMonth() === month.getMonth(),
      }
    })
  }, [month])

  function shiftMonth(amount) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1))
  }

  return (
    <section className="dash-panel dash-calendar" aria-labelledby="dash-calendar-title">
      <div className="dash-cal-head">
        <h2 id="dash-calendar-title" className="dash-cal-title">
          <CalendarDays size={17} aria-hidden="true" />
          {month.toLocaleDateString('en', { month: 'long', year: 'numeric' })}
        </h2>
        <div className="dash-cal-nav">
          <button type="button" aria-label="Previous month" onClick={() => shiftMonth(-1)}>
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)}>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="dash-cal-weekdays" aria-hidden="true">
        {WEEKDAYS.map((day) => <span key={day}>{day}</span>)}
      </div>

      <ol className="dash-cal-grid">
        {cells.map((cell) => {
          const status = cell.inMonth ? statusForDay(cell.key, statusMap, habitDates, todayKey) : 'none'
          return (
            <li
              key={cell.key}
              className={`dash-cal-day${cell.inMonth ? '' : ' is-outside'}${cell.key === todayKey ? ' is-today' : ''}`}
            >
              <span className="dash-cal-num">{cell.day}</span>
              <span className={`dash-cal-dot tone-${status}`} aria-hidden="true" />
              <span className="visually-hidden">
                {cell.inMonth ? STATUS_TEXT[status] : 'Outside this month'}
              </span>
            </li>
          )
        })}
      </ol>

      <ul className="dash-cal-legend">
        {LEGEND.map(({ tone, label }) => (
          <li key={tone}>
            <span className={`dash-cal-dot tone-${tone}`} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}

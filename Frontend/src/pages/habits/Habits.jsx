import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/layout/PageHeader'
import Button from '../../components/common/Button'
import ConfirmationDialog from '../../components/common/ConfirmationDialog'
import HabitForm from '../../components/habits/HabitForm'
import HabitList from '../../components/habits/HabitList'

export default function Habits() {
  const { habits, save, update, remove } = useAppData()
  const [tab, setTab] = useState('active')
  const [editing, setEditing] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const visible = habits.filter((habit) => tab === 'active' ? habit.active !== false : habit.active === false)
  const closeForm = () => { setEditing(null); setFormOpen(false) }
  const toggle = async (habit, today) => {
    const dates = habit.completedDates || []
    try {
      await update('habits', habit.id, { completedDates: dates.includes(today) ? dates.filter((date) => date !== today) : [...dates, today] })
      toast.success(dates.includes(today) ? 'Habit unchecked for today.' : 'Great job showing up today!')
    } catch (error) {
      toast.error(error.message)
    }
  }
  async function deleteHabit() {
    try {
      await remove('habits', deleting.id)
      setDeleting(null)
      toast.success('Habit deleted.')
    } catch (error) {
      toast.error(error.message)
    }
  }
  return <>
    <PageHeader eyebrow="ROUTINES THAT STICK" title="Habits" description="Build the small rituals that make your days feel better." action={<Button onClick={() => { setEditing(null); setFormOpen(true) }}><Plus size={17} /> New habit</Button>} />
    <div className="habit-summary"><div><span className="summary-label">Active routines</span><strong>{habits.filter((habit) => habit.active !== false).length}</strong></div><div><span className="summary-label">Done today</span><strong>{habits.filter((habit) => (habit.completedDates || []).includes(new Date().toISOString().slice(0, 10))).length}</strong></div><div><span className="summary-label">Your check-ins</span><strong>{habits.reduce((sum, habit) => sum + (habit.completedDates || []).length, 0)}</strong></div></div>
    <div className="tab-row"><button className={tab === 'active' ? 'tab-active' : ''} onClick={() => setTab('active')}>Active <span>{habits.filter((habit) => habit.active !== false).length}</span></button><button className={tab === 'inactive' ? 'tab-active' : ''} onClick={() => setTab('inactive')}>Archived <span>{habits.filter((habit) => habit.active === false).length}</span></button></div>
    <HabitList habits={visible} onToggle={toggle} onEdit={(habit) => { setEditing(habit); setFormOpen(true) }} onDelete={setDeleting} />
    {formOpen && <HabitForm habit={editing} onClose={closeForm} onSave={(habit) => save('habits', habit)} />}
    {deleting && <ConfirmationDialog message={`“${deleting.name}” will be removed from your routines.`} onCancel={() => setDeleting(null)} onConfirm={deleteHabit} />}
  </>
}
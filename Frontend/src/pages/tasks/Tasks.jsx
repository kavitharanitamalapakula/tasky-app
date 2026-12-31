import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/layout/PageHeader'
import Button from '../../components/common/Button'
import ConfirmationDialog from '../../components/common/ConfirmationDialog'
import TaskFilters from '../../components/tasks/TaskFilters'
import TaskList from '../../components/tasks/TaskList'
import TaskForm from '../../components/tasks/TaskForm'

const priorityWeight = { High: 0, Medium: 1, Low: 2 }

export default function Tasks() {
  const { tasks, save, update, remove } = useAppData()
  const [filters, setFilters] = useState({ search: '', status: 'all', category: 'all', sort: 'date' })
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const categories = [...new Set(tasks.map((task) => task.category || 'Personal'))]
  const filtered = useMemo(() => tasks.filter((task) => {
    const matchesSearch = `${task.title} ${task.description} ${task.category}`.toLowerCase().includes(filters.search.toLowerCase())
    return matchesSearch && (filters.status === 'all' || task.status === filters.status) && (filters.category === 'all' || task.category === filters.category)
  }).sort((a, b) => filters.sort === 'priority' ? priorityWeight[a.priority] - priorityWeight[b.priority] : (a.scheduledDate || '').localeCompare(b.scheduledDate || '')), [tasks, filters])

  function edit(task = null) { setEditing(task); setFormOpen(true) }
  function closeForm() { setFormOpen(false); setEditing(null) }
  async function removeTask() {
    try {
      await remove('tasks', deleting.id)
      setDeleting(null)
      toast.success('Task deleted.')
    } catch (error) {
      toast.error(error.message)
    }
  }

  async function changeStatus(id, status) {
    try {
      await update('tasks', id, { status })
      toast.success(`Task marked ${status.replace('-', ' ')}.`)
    } catch (error) {
      toast.error(error.message)
    }
  }

  return <><PageHeader eyebrow="YOUR PLAN, YOUR PACE" title="Tasks" description="Keep your priorities clear and your next steps within reach." action={<Button onClick={() => edit()}><Plus size={17} /> Add task</Button>} />
    <div className="task-overview"><span><strong>{tasks.length}</strong> total tasks</span><span><strong>{tasks.filter((task) => task.status === 'completed').length}</strong> completed</span><span><strong>{tasks.filter((task) => task.status === 'pending').length}</strong> still to do</span></div>
    <TaskFilters filters={filters} onChange={setFilters} categories={categories} />
    <TaskList tasks={filtered} onStatus={changeStatus} onEdit={edit} onDelete={setDeleting} />
    {formOpen && <TaskForm task={editing} onClose={closeForm} onSave={(task) => save('tasks', task)} />}
    {deleting && <ConfirmationDialog message={`“${deleting.title}” will be permanently removed.`} onCancel={() => setDeleting(null)} onConfirm={removeTask} />}
  </>
}
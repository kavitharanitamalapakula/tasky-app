import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/layout/PageHeader'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import ConfirmationDialog from '../../components/common/ConfirmationDialog'
import GoalForm from '../../components/goals/GoalForm'
import GoalList from '../../components/goals/GoalList'
import MilestoneList from '../../components/goals/MilestoneList'

export default function Goals() {
  const { goals, save, update, remove } = useAppData()
  const [editing, setEditing] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [milestoneGoal, setMilestoneGoal] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const openForm = (goal = null) => { setEditing(goal); setFormOpen(true) }
  async function changeMilestones(goal, milestones) {
    try {
      const updated = await update('goals', goal.id, { milestones })
      setMilestoneGoal(updated)
    } catch (error) {
      toast.error(error.message)
    }
  }
  async function deleteGoal() {
    try {
      await remove('goals', deleting.id)
      setDeleting(null)
      toast.success('Goal deleted.')
    } catch (error) {
      toast.error(error.message)
    }
  }
  return <>
    <PageHeader eyebrow="AIM WITH INTENTION" title="Goals" description="Turn your bigger dreams into small, steady progress." action={<Button onClick={() => openForm()}><Plus size={17} /> New goal</Button>} />
    <div className="goal-summary"><span><strong>{goals.filter((goal) => goal.progress < 100).length}</strong> in progress</span><span><strong>{goals.filter((goal) => goal.progress >= 100).length}</strong> completed</span><span><strong>{goals.reduce((sum, goal) => sum + (goal.milestones || []).filter((item) => item.completed).length, 0)}</strong> milestones reached</span></div>
    <GoalList goals={goals} onEdit={openForm} onDelete={setDeleting} />
    {formOpen && <GoalForm goal={editing} onClose={() => { setFormOpen(false); setEditing(null) }} onSave={(goal) => save('goals', goal)} />}
    {milestoneGoal && <Modal title={`${milestoneGoal.title} · milestones`} onClose={() => setMilestoneGoal(null)}><MilestoneList milestones={milestoneGoal.milestones || []} onChange={(milestones) => changeMilestones(milestoneGoal, milestones)} /></Modal>}
    {goals.length > 0 && <div className="milestone-open-list">{goals.map((goal) => <button className="text-action" key={goal.id} onClick={() => setMilestoneGoal(goal)}>Manage milestones for {goal.title}</button>)}</div>}
    {deleting && <ConfirmationDialog message={`“${deleting.title}” and its milestones will be removed.`} onCancel={() => setDeleting(null)} onConfirm={deleteGoal} />}
  </>
}
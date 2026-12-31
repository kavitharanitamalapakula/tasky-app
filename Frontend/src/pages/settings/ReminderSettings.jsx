import { toast } from 'react-toastify'
import PageHeader from '../../components/layout/PageHeader'
import { useAuth } from '../../context/AuthContext'

export default function ReminderSettings() {
  const { user, updateProfile } = useAuth()
  const enabled = user?.remindersEnabled !== false
  async function toggle() {
    try {
      await updateProfile({ remindersEnabled: !enabled })
      toast.success(`Reminders ${!enabled ? 'enabled' : 'paused'}.`)
    } catch (error) {
      toast.error(error.message)
    }
  }
  return <><PageHeader eyebrow="GENTLE NUDGES" title="Reminder settings" description="Choose whether Trackwise should remind you about the activities you set a reminder for." /><section className="panel settings-panel"><div className="setting-row reminder-setting-row"><span className="setting-icon">◷</span><span><strong>Task reminders</strong><small>Show reminders for tasks scheduled today.</small></span><button className={`toggle-switch${enabled ? ' toggle-on' : ''}`} role="switch" aria-checked={enabled} aria-label="Enable task reminders" onClick={toggle}><span /></button></div><p className="reminder-note">Reminders are shown in your notification bell. You can choose which activities have a reminder when you create or edit them.</p></section></>
}
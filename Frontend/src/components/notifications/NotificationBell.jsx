import { useEffect, useRef, useState } from 'react'
import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'
import { generateReminders, getNotifications, markAllNotificationsRead, markNotificationRead } from '../../services/notificationService'
import NotificationList from './NotificationList'

export default function NotificationBell() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [snapshot, setSnapshot] = useState({ userId: null, items: [] })
  const ref = useRef(null)
  const userId = user?.id
  const remindersEnabled = user?.remindersEnabled
  const items = snapshot.userId === userId ? snapshot.items : []
  const visibleItems = remindersEnabled === false ? items.filter((item) => item.type !== 'reminder') : items
  const readIds = visibleItems.filter((item) => item.read).map((item) => item.id)
  const unread = visibleItems.filter((item) => !item.read).length

  useEffect(() => {
    let active = true
    async function loadNotifications() {
      try {
        if (remindersEnabled !== false) await generateReminders()
        const notifications = await getNotifications()
        if (active) setSnapshot({ userId, items: notifications })
      } catch (error) {
        if (active) toast.error(error.message)
      }
    }
    if (userId) loadNotifications()
    return () => { active = false }
  }, [userId, remindersEnabled])

  useEffect(() => {
    const close = (event) => { if (ref.current && !ref.current.contains(event.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  async function markRead(id) {
    try {
      const updated = await markNotificationRead(id)
      setSnapshot((current) => ({ ...current, items: current.items.map((item) => item.id === id ? updated : item) }))
    } catch (error) {
      toast.error(error.message)
    }
  }
  async function clear() {
    try {
      await markAllNotificationsRead()
      setSnapshot((current) => ({ ...current, items: current.items.map((item) => ({ ...item, read: true })) }))
    } catch (error) {
      toast.error(error.message)
    }
  }
  return <div className="notification-anchor" ref={ref}><button className="icon-button notification-trigger" aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`} onClick={() => setOpen((value) => !value)}><Bell size={19} />{unread > 0 && <span className="notification-count">{unread}</span>}</button>{open && <NotificationList items={visibleItems} readIds={readIds} onRead={markRead} onClear={clear} />}<Link className="notification-settings-link" to="/settings/reminders" aria-label="Reminder settings" /></div>
}
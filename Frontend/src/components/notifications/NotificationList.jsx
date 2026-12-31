import { Bell, Check, Trash2 } from 'lucide-react'

export default function NotificationList({ items, readIds, onRead, onClear }) {
  return <div className="notification-popover"><div className="notification-heading"><strong>Notifications</strong><button className="text-action" onClick={onClear}><Trash2 size={14} /> Mark all read</button></div>{items.length ? items.map((item) => <button className={`notification-item${readIds.includes(item.id) ? ' notification-read' : ''}`} key={item.id} onClick={() => onRead(item.id)}><span className="notification-icon"><Bell size={16} /></span><span><strong>{item.title}</strong><small>{item.message}</small></span>{readIds.includes(item.id) && <Check size={14} />}</button>) : <div className="notification-empty">You’re all caught up.</div>}</div>
}
import Modal from './Modal'
import Button from './Button'

export default function ConfirmationDialog({ title = 'Delete this item?', message = 'This action cannot be undone.', onCancel, onConfirm }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="muted">{message}</p>
      <div className="form-actions"><Button variant="secondary" onClick={onCancel}>Cancel</Button><Button variant="danger" onClick={onConfirm}>Delete</Button></div>
    </Modal>
  )
}
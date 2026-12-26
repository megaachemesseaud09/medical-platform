import Modal from './Modal.jsx';
import Button from '../Button/Button.jsx';

// Shared confirmation modal used before deleting a record
export default function ConfirmDeleteModal({ isOpen, onClose, onConfirm, itemName }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Delete" size="sm">
      <p className="confirm-text">
        Are you sure you want to delete <strong>{itemName}</strong>? This action
        cannot be undone.
      </p>
      <div className="modal-actions">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Delete
        </Button>
      </div>
    </Modal>
  );
}

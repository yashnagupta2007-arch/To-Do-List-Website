function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div
        className="confirm-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <p>Press yes to confirm. This action is Permanent.</p>

        <div className="confirm-actions">
          <button className="yes" onClick={onConfirm}>
            Yes
          </button>
          <button className="no" onClick={onCancel}>
            No
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;

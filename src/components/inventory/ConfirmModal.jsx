export default function ConfirmModal({
  onConfirm,
  onCancel
}) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Підтвердження</h2>

        <p>
          Ви точно хочете видалити цей інвентар?
        </p>

        <div className="modal-actions">
          <button
            className="danger"
            onClick={onConfirm}
          >
            Так, видалити
          </button>

          <button onClick={onCancel}>
            Скасувати
          </button>
        </div>
      </div>
    </div>
  );
}
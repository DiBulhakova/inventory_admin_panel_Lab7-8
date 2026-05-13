export default function InventoryQuickView({
  item,
  onClose
}) {
  return (
    <div className="modal-backdrop">
      <div className="modal quick-view">
        <button
          className="close"
          onClick={onClose}
        >
          ×
        </button>

        <img
          src={item.photo}
          alt={item.inventory_name}
        />

        <h2>{item.inventory_name}</h2>

        <p>{item.description}</p>
      </div>
    </div>
  );
}
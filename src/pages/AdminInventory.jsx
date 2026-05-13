import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  deleteInventory,
  getInventory
} from "../services/inventoryApi";

import InventoryTable from "../components/inventory/InventoryTable";

import ConfirmModal from "../components/inventory/ConfirmModal";

export default function AdminInventory() {
  const [items, setItems] = useState([]);

  const [deleteId, setDeleteId] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const loadItems = async () => {
    try {
      setLoading(true);

      const data = await getInventory();

      setItems(data);
    } catch {
      setError("Помилка завантаження інвентарю");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleDelete = async () => {
    await deleteInventory(deleteId);

    setDeleteId(null);

    loadItems();
  };

  if (loading) {
    return <p>Завантаження...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <section>
      <div className="page-header">
        <h1>Адмін-панель складу</h1>

        <Link
          className="btn"
          to="/admin/create"
        >
          Додати інвентар
        </Link>
      </div>

      {items.length === 0 ? (
        <p>Інвентар поки порожній.</p>
      ) : (
        <InventoryTable
          items={items}
          onDelete={setDeleteId}
        />
      )}

      {deleteId && (
        <ConfirmModal
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </section>
  );
}
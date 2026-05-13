import {
  useEffect,
  useState
} from "react";

import {
  getInventory
} from "../../services/inventoryApi";

import InventoryCard from "./InventoryCard";

import InventoryQuickView from "./InventoryQuickView";

export default function InventoryGallery() {
  const [items, setItems] = useState([]);

  const [selectedItem, setSelectedItem] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    getInventory()
      .then(setItems)
      .catch(() =>
        setError(
          "Не вдалося завантажити галерею"
        )
      )
      .finally(() =>
        setLoading(false)
      );
  }, []);

  if (loading) {
    return (
      <div className="skeleton-grid">
        <div></div>
        <div></div>
        <div></div>
      </div>
    );
  }

  if (error) {
    return (
      <p className="error">{error}</p>
    );
  }

  if (items.length === 0) {
    return (
      <p>
        Інвентар поки відсутній.
      </p>
    );
  }

  return (
    <>
      <div className="grid">
        {items.map((item) => (
          <InventoryCard
            key={item.id}
            item={item}
            onOpen={setSelectedItem}
          />
        ))}
      </div>

      {selectedItem && (
        <InventoryQuickView
          item={selectedItem}
          onClose={() =>
            setSelectedItem(null)
          }
        />
      )}
    </>
  );
}
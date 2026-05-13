import {
  useEffect,
  useState
} from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import InventoryForm from "../components/inventory/InventoryForm";

import {
  getInventoryById,
  updateInventory
} from "../services/inventoryApi";

export default function AdminInventoryEdit() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [item, setItem] = useState(null);

  useEffect(() => {
    getInventoryById(id).then(setItem);
  }, [id]);

  const handleUpdate = async (
    updatedItem
  ) => {
    await updateInventory(id, updatedItem);

    navigate("/admin");
  };

  if (!item) {
    return <p>Завантаження...</p>;
  }

  return (
    <section>
      <h1>Редагування інвентарю</h1>

      <InventoryForm
        initialData={item}
        onSubmit={handleUpdate}
        buttonText="Зберегти зміни"
      />
    </section>
  );
}
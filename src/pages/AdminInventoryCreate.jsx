import { useNavigate } from "react-router-dom";

import InventoryForm from "../components/inventory/InventoryForm";

import {
  createInventory
} from "../services/inventoryApi";

export default function AdminInventoryCreate() {
  const navigate = useNavigate();

  const handleCreate = async (item) => {
    await createInventory(item);

    navigate("/admin");
  };

  return (
    <section>
      <h1>Додавання інвентарю</h1>

      <InventoryForm
        onSubmit={handleCreate}
        buttonText="Додати"
      />
    </section>
  );
}
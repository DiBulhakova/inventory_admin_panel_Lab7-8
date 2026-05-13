import { useState } from "react";

export default function InventoryForm({
  initialData,
  onSubmit,
  buttonText
}) {
  const [form, setForm] = useState({
    inventory_name:
      initialData?.inventory_name || "",

    description:
      initialData?.description || "",

    photo:
      initialData?.photo || ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.inventory_name.trim()) {
      setError(
        "Назва інвентарю є обовʼязковою"
      );

      return;
    }

    onSubmit(form);
  };

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
    >
      {error && (
        <p className="error">{error}</p>
      )}

      <label>
        Назва інвентарю

        <input
          name="inventory_name"
          value={form.inventory_name}
          onChange={handleChange}
          placeholder="Наприклад: Ноутбук Lenovo"
        />
      </label>

      <label>
        Опис

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Короткий опис інвентарю"
        />
      </label>

      <label>
        Фото URL

        <input
          name="photo"
          value={form.photo}
          onChange={handleChange}
          placeholder="Посилання на зображення"
        />
      </label>

      <button
        className="btn"
        type="submit"
      >
        {buttonText}
      </button>
    </form>
  );
}
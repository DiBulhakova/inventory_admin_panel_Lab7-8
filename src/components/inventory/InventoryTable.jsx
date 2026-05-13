import { Link } from "react-router-dom";

export default function InventoryTable({ items, onDelete }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Фото</th>
          <th>Назва</th>
          <th>Опис</th>
          <th>Дії</th>
        </tr>
      </thead>

      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>
              <img
                className="table-img"
                src={item.photo}
                alt={item.inventory_name}
              />
            </td>

            <td>{item.inventory_name}</td>

            <td>{item.description}</td>

            <td className="actions">
              <Link to={`/admin/${item.id}`}>Переглянути</Link>

              <Link to={`/admin/edit/${item.id}`}>
                Редагувати
              </Link>

              <button onClick={() => onDelete(item.id)}>
                Видалити
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
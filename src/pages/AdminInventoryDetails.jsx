import {
  useEffect,
  useState
} from "react";

import {
  Link,
  useParams
} from "react-router-dom";

import {
  getInventoryById
} from "../services/inventoryApi";

export default function AdminInventoryDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(null);

  useEffect(() => {
    getInventoryById(id).then(setItem);
  }, [id]);

  if (!item) {
    return <p>Завантаження...</p>;
  }

  return (
    <section className="details">
      <img
        src={item.photo}
        alt={item.inventory_name}
      />

      <div>
        <h1>{item.inventory_name}</h1>

        <p>{item.description}</p>

        <Link
          className="btn"
          to="/admin"
        >
          Назад
        </Link>
      </div>
    </section>
  );
}
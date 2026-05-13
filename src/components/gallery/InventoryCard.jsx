import {
  useFavorites
} from "../../store/FavoritesContext";

export default function InventoryCard({
  item,
  onOpen
}) {
  const {
    toggleFavorite,
    isFavorite
  } = useFavorites();

  return (
    <article className="card">
      <img
        src={item.photo}
        alt={item.inventory_name}
        onClick={() => onOpen(item)}
      />

      <div className="card-body">
        <h3>{item.inventory_name}</h3>

        <div className="card-actions">
          <button
            onClick={() => onOpen(item)}
          >
            Деталі
          </button>

          <button
            onClick={() =>
              toggleFavorite(item)
            }
          >
            {isFavorite(item.id)
              ? "❤️"
              : "🤍"}
          </button>
        </div>
      </div>
    </article>
  );
}
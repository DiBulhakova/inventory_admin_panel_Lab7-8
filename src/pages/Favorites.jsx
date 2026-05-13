import {
  useFavorites
} from "../store/FavoritesContext";

export default function Favorites() {
  const {
    favorites,
    removeFavorite
  } = useFavorites();

  return (
    <section>
      <h1>Улюблені інвентарі</h1>

      {favorites.length === 0 ? (
        <p>
          Улюблених інвентарів поки немає.
        </p>
      ) : (
        <div className="grid">
          {favorites.map((item) => (
            <article
              className="card"
              key={item.id}
            >
              <img
                src={item.photo}
                alt={item.inventory_name}
              />

              <div className="card-body">
                <h3>
                  {item.inventory_name}
                </h3>

                <p>
                  {item.description}
                </p>

                <button
                  onClick={() =>
                    removeFavorite(item.id)
                  }
                >
                  Видалити з улюблених
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({
  children
}) {
  const [favorites, setFavorites] =
    useState(() => {
      const saved =
        localStorage.getItem("favorites");

      return saved
        ? JSON.parse(saved)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const toggleFavorite = (item) => {
    const exists = favorites.some(
      (fav) => fav.id === item.id
    );

    if (exists) {
      setFavorites(
        favorites.filter(
          (fav) => fav.id !== item.id
        )
      );
    } else {
      setFavorites([
        ...favorites,
        item
      ]);
    }
  };

  const isFavorite = (id) => {
    return favorites.some(
      (item) => item.id === id
    );
  };

  const removeFavorite = (id) => {
    setFavorites(
      favorites.filter(
        (item) => item.id !== id
      )
    );
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        removeFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
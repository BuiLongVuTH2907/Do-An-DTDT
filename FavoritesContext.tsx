import { createContext, ReactNode, useState } from "react";

type Hotel = {
  id: string;
  name?: string;
  image?: string;
};

type FavoritesContextType = {
  favorites: Hotel[];
  toggleFavorite: (hotel: Hotel) => void;
};

export const FavoritesContext = createContext<FavoritesContextType | null>(
  null,
);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Hotel[]>([]);

  const toggleFavorite = (hotel: Hotel) => {
    const exists = favorites.find((h) => h.id === hotel.id);

    if (exists) {
      setFavorites(favorites.filter((h) => h.id !== hotel.id));
    } else {
      setFavorites([...favorites, hotel]);
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

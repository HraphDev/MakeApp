import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "FAVORITES";

interface Product {
  id: number;
  image_link: string;
  brand: string;
  name: string;
  category?: string;
  price: string;
  product_colors?: any[];
}

interface FavoritesContextType {
  favorites: Product[];
  addFavorite: (product: Product) => Promise<void>;
  removeFavorite: (id: number) => Promise<void>;
  isFavorite: (id: number) => boolean;
  clearAllFavorites: () => Promise<void>;
  isLoading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load favorites on mount
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setIsLoading(true);
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        setFavorites(parsed);
        console.log("✅ Loaded favorites:", parsed.length);
      } else {
        setFavorites([]);
      }
    } catch (error) {
      console.error("❌ Failed to load favorites", error);
      setFavorites([]);
    } finally {
      setIsLoading(false);
    }
  };

  const addFavorite = useCallback(async (product: Product) => {
    try {
      setFavorites((currentFavorites) => {
        // Check if already exists
        const exists = currentFavorites.some((f) => f.id === product.id);
        if (exists) {
          console.log("ℹ️ Product already in favorites");
          return currentFavorites;
        }

        // Add to beginning of array
        const newFavorites = [product, ...currentFavorites];
        
        // Save to storage asynchronously
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites))
          .then(() => console.log("✅ Added to favorites:", product.name))
          .catch((error) => console.error("❌ Failed to save favorite", error));
        
        return newFavorites;
      });
    } catch (error) {
      console.error("❌ Failed to add favorite", error);
    }
  }, []);

  const removeFavorite = useCallback(async (id: number) => {
    try {
      setFavorites((currentFavorites) => {
        // Filter out the product
        const newFavorites = currentFavorites.filter((f) => f.id !== id);
        
        // Save to storage asynchronously
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites))
          .then(() => console.log("✅ Removed from favorites, ID:", id))
          .catch((error) => console.error("❌ Failed to save after removal", error));
        
        return newFavorites;
      });
    } catch (error) {
      console.error("❌ Failed to remove favorite", error);
    }
  }, []);

  const isFavorite = useCallback(
    (id: number) => {
      return favorites.some((f) => f.id === id);
    },
    [favorites]
  );

  const clearAllFavorites = useCallback(async () => {
    try {
      setFavorites([]);
      await AsyncStorage.removeItem(STORAGE_KEY);
      console.log("✅ Cleared all favorites");
    } catch (error) {
      console.error("❌ Failed to clear favorites", error);
    }
  }, []);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        clearAllFavorites,
        isLoading,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
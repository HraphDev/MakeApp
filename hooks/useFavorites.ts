import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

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

export function useFavorites() {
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
        console.log("Loaded favorites:", parsed.length);
      } else {
        setFavorites([]);
      }
    } catch (error) {
      console.error("Failed to load favorites", error);
      setFavorites([]);
    } finally {
      setIsLoading(false);
    }
  };

  const addFavorite = useCallback(
    async (product: Product) => {
      try {
        // Check if already exists
        const exists = favorites.some((f) => f.id === product.id);
        if (exists) {
          console.log("Product already in favorites");
          return;
        }

        // Add to beginning of array
        const newFavorites = [product, ...favorites];
        
        // Update state immediately
        setFavorites(newFavorites);
        
        // Save to storage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
        console.log("Added to favorites:", product.name);
      } catch (error) {
        console.error("Failed to add favorite", error);
      }
    },
    [favorites]
  );

  const removeFavorite = useCallback(
    async (id: number) => {
      try {
        // Filter out the product
        const newFavorites = favorites.filter((f) => f.id !== id);
        
        // Update state immediately
        setFavorites(newFavorites);
        
        // Save to storage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
        console.log("Removed from favorites, ID:", id);
      } catch (error) {
        console.error("Failed to remove favorite", error);
      }
    },
    [favorites]
  );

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
      console.log("Cleared all favorites");
    } catch (error) {
      console.error("Failed to clear favorites", error);
    }
  }, []);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    clearAllFavorites,
    isLoading,
  };
}
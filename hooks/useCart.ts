import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "CART";

interface Product {
  id: number;
  image_link: string;
  brand: string;
  name: string;
  category?: string;
  price: string;
  product_colors?: any[];
}

interface CartItem extends Product {
  quantity: number;
}

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load cart on mount
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setIsLoading(true);
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        setCartItems(parsed);
        console.log("Loaded cart:", parsed.length, "items");
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error("Failed to load cart", error);
      setCartItems([]);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = useCallback(
    async (product: Product, quantity: number = 1) => {
      try {
        // Check if product already in cart
        const existingIndex = cartItems.findIndex((item) => item.id === product.id);

        let newCart: CartItem[];

        if (existingIndex >= 0) {
          // Update quantity if already exists
          newCart = [...cartItems];
          newCart[existingIndex].quantity += quantity;
          console.log("Updated quantity in cart:", product.name);
        } else {
          // Add new item to cart
          const newItem: CartItem = { ...product, quantity };
          newCart = [...cartItems, newItem];
          console.log("Added new item to cart:", product.name);
        }

        // Update state immediately
        setCartItems(newCart);

        // Save to storage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newCart));
      } catch (error) {
        console.error("Failed to add to cart", error);
      }
    },
    [cartItems]
  );

  const removeFromCart = useCallback(
    async (id: number) => {
      try {
        const newCart = cartItems.filter((item) => item.id !== id);

        // Update state immediately
        setCartItems(newCart);

        // Save to storage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newCart));
        console.log("Removed from cart, ID:", id);
      } catch (error) {
        console.error("Failed to remove from cart", error);
      }
    },
    [cartItems]
  );

  const updateQuantity = useCallback(
    async (id: number, quantity: number) => {
      try {
        if (quantity <= 0) {
          // Remove if quantity is 0 or less
          await removeFromCart(id);
          return;
        }

        const newCart = cartItems.map((item) =>
          item.id === id ? { ...item, quantity } : item
        );

        // Update state immediately
        setCartItems(newCart);

        // Save to storage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newCart));
        console.log("Updated quantity for ID:", id);
      } catch (error) {
        console.error("Failed to update quantity", error);
      }
    },
    [cartItems, removeFromCart]
  );

  const clearCart = useCallback(async () => {
    try {
      setCartItems([]);
      await AsyncStorage.removeItem(STORAGE_KEY);
      console.log("Cleared cart");
    } catch (error) {
      console.error("Failed to clear cart", error);
    }
  }, []);

  const isInCart = useCallback(
    (id: number) => {
      return cartItems.some((item) => item.id === id);
    },
    [cartItems]
  );

  const getCartItemQuantity = useCallback(
    (id: number) => {
      const item = cartItems.find((item) => item.id === id);
      return item ? item.quantity : 0;
    },
    [cartItems]
  );

  // Calculate total price
  const totalPrice = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price) || 0;
    return sum + price * item.quantity;
  }, 0);

  // Calculate total items
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItemQuantity,
    totalPrice,
    totalItems,
    isLoading,
  };
}
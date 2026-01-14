import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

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

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  removeFromCart: (id: number) => Promise<void>;
  updateQuantity: (id: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  isInCart: (id: number) => boolean;
  getCartItemQuantity: (id: number) => number;
  totalPrice: number;
  totalItems: number;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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
        console.log("✅ Loaded cart:", parsed.length, "items");
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error("❌ Failed to load cart", error);
      setCartItems([]);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = useCallback(async (product: Product, quantity: number = 1) => {
    try {
      setCartItems((currentCart) => {
        const existingIndex = currentCart.findIndex((item) => item.id === product.id);

        let newCart: CartItem[];

        if (existingIndex >= 0) {
          newCart = [...currentCart];
          newCart[existingIndex].quantity += quantity;
          console.log("✅ Updated quantity in cart:", product.name);
        } else {
          const newItem: CartItem = { ...product, quantity };
          newCart = [...currentCart, newItem];
          console.log("✅ Added new item to cart:", product.name);
        }

        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newCart))
          .catch((error) => console.error("❌ Failed to save cart", error));

        return newCart;
      });
    } catch (error) {
      console.error("❌ Failed to add to cart", error);
    }
  }, []);

  const removeFromCart = useCallback(async (id: number) => {
    try {
      setCartItems((currentCart) => {
        const newCart = currentCart.filter((item) => item.id !== id);

        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newCart))
          .then(() => console.log("✅ Removed from cart, ID:", id))
          .catch((error) => console.error("❌ Failed to save cart", error));

        return newCart;
      });
    } catch (error) {
      console.error("❌ Failed to remove from cart", error);
    }
  }, []);

  const updateQuantity = useCallback(async (id: number, quantity: number) => {
    try {
      if (quantity <= 0) {
        await removeFromCart(id);
        return;
      }

      setCartItems((currentCart) => {
        const newCart = currentCart.map((item) =>
          item.id === id ? { ...item, quantity } : item
        );

        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newCart))
          .then(() => console.log("✅ Updated quantity for ID:", id))
          .catch((error) => console.error("❌ Failed to save cart", error));

        return newCart;
      });
    } catch (error) {
      console.error("❌ Failed to update quantity", error);
    }
  }, [removeFromCart]);

  const clearCart = useCallback(async () => {
    try {
      setCartItems([]);
      await AsyncStorage.removeItem(STORAGE_KEY);
      console.log("✅ Cleared cart");
    } catch (error) {
      console.error("❌ Failed to clear cart", error);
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

  const totalPrice = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price) || 0;
    return sum + price * item.quantity;
  }, 0);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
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
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
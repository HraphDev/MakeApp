import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const API_URL = "https://makeup-api.herokuapp.com/api/v1/products.json";
const STORAGE_KEY = "PRODUCTS";

export function useProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProducts(JSON.parse(saved));
      } else {
        const response = await axios.get(API_URL);
        setProducts(response.data.slice(0, 30)); // limit for performance
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(response.data.slice(0, 30))
        );
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const save = async (data: any[]) => {
    setProducts(data);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const addProduct = async (product: any) => {
    const newProduct = { ...product, id: Date.now() };
    await save([newProduct, ...products]);
  };

  const updateProduct = async (id: number, updated: any) => {
    const newList = products.map((p) =>
      p.id === id ? { ...p, ...updated } : p
    );
    await save(newList);
  };

  const deleteProduct = async (id: number) => {
    const newList = products.filter((p) => p.id !== id);
    await save(newList);
  };

  return {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}

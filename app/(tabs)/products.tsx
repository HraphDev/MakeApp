import { View, FlatList, ActivityIndicator, Text } from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";
import CatalogProductCard from "../../components/CatalogProductCard";

const API_URL = "http://makeup-api.herokuapp.com/api/v1/products.json";

export default function ProductsScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      
      // Filter out products with missing or invalid image URLs
      const validProducts = res.data
        .filter((product: any) => {
          // Check if image_link exists and is not empty
          if (!product.image_link || product.image_link.trim() === "") {
            return false;
          }
          
          // Check if it's a valid URL format
          try {
            new URL(product.image_link);
            return true;
          } catch {
            return false;
          }
        })
        .slice(0, 40); // limit for performance
      
      setProducts(validProducts);
      console.log(`Loaded ${validProducts.length} products with valid images`);
    } catch (e) {
      console.log("Error loading products:", e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#ff69b4" />
        <Text style={{ marginTop: 10, color: "#666" }}>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f8f8f8" }}>
      <Text
        style={{
          fontSize: 22,
          fontWeight: "600",
          textAlign: "center",
          marginVertical: 15,
        }}
      >
        Listing Products ({products.length})
      </Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => <CatalogProductCard item={item} />}
        contentContainerStyle={{ paddingHorizontal: 8 }}
      />
    </View>
  );
}
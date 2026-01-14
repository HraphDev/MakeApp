import { useRouter } from "expo-router";
import { Image, Pressable, Text, View, TouchableOpacity, GestureResponderEvent } from "react-native";
import { useFavorites } from "../contexts/FavoritesContext";
import { useState } from "react";

interface ProductColor {
  hex_value: string;
}

interface Product {
  id: number;
  image_link: string;
  brand: string;
  name: string;
  category?: string;
  price: string;
  product_colors?: ProductColor[];
}

interface CatalogProductCardProps {
  item: Product;
}

export default function CatalogProductCard({ item }: CatalogProductCardProps) {
  const router = useRouter();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(item.id);
  const [imageError, setImageError] = useState(false);

  // Handle favorite toggle
  const handleFavoritePress = async (e: GestureResponderEvent) => {
    e.stopPropagation(); // Prevent card press when tapping heart
    if (favorite) {
      await removeFavorite(item.id);
    } else {
      await addFavorite(item);
    }
  };

  return (
    <Pressable
      onPress={() => router.push(`/product/${item.id}`)}
      style={({ pressed }) => [
        {
          flex: 1,
          backgroundColor: "#fff",
          margin: 8,
          borderRadius: 14,
          padding: 10,
          elevation: pressed ? 6 : 3,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View>
        {!imageError ? (
          <Image
            source={{ uri: item.image_link }}
            style={{
              height: 160,
              borderRadius: 10,
              backgroundColor: "#f2f2f2",
            }}
            resizeMode="contain"
            onError={() => setImageError(true)}
          />
        ) : (
          <View
            style={{
              height: 160,
              borderRadius: 10,
              backgroundColor: "#f2f2f2",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 40, marginBottom: 5 }}>📦</Text>
            <Text style={{ fontSize: 12, color: "#999" }}>No Image</Text>
          </View>
        )}

        {/* Favorite Button - Always visible */}
        <TouchableOpacity
          onPress={handleFavoritePress}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            backgroundColor: favorite ? "#ff69b4" : "rgba(255,255,255,0.9)",
            padding: 8,
            borderRadius: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 3,
            elevation: 3,
          }}
        >
          <Text style={{ fontSize: 16 }}>
            {favorite ? "❤️" : "🤍"}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={{ fontSize: 12, color: "#777", marginTop: 6 }}>
        {item.brand}
      </Text>

      <Text style={{ fontWeight: "600", marginVertical: 4 }}>{item.name}</Text>

      <Text style={{ fontSize: 12, color: "#555" }}>
        Category: {item.category || "N/A"}
      </Text>

      <Text style={{ fontWeight: "bold", marginVertical: 4 }}>${item.price}</Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 6 }}>
        {item.product_colors?.slice(0, 12).map((c: ProductColor, index: number) => (
          <View
            key={index}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: c.hex_value,
              marginRight: 4,
              marginBottom: 4,
            }}
          />
        ))}
      </View>
    </Pressable>
  );
}
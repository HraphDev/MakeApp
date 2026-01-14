import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useCart } from "../../contexts/CartContext";
import { useFavorites } from "../../contexts/FavoritesContext";
interface Product {
  id: number;
  name: string;
  brand: string;
  price: string;
  image_link: string;
  description?: string;
  category?: string;
  product_colors?: any[];
}

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { addToCart, isInCart, getCartItemQuantity } = useCart();

  const favorite = product ? isFavorite(product.id) : false;
  const inCart = product ? isInCart(product.id) : false;
  const cartQuantity = product ? getCartItemQuantity(product.id) : 0;

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      // Replace with your actual API call
      const response = await fetch(
        `http://makeup-api.herokuapp.com/api/v1/products/${id}.json`
      );
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error("Failed to load product", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!product) return;

    if (favorite) {
      await removeFavorite(product.id);
    } else {
      await addFavorite(product);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;

    await addToCart(product, quantity);
    
    Alert.alert(
      "Added to Cart! 🛒",
      `${quantity} x ${product.name} added to your cart`,
      [
        { text: "Continue Shopping", style: "cancel" },
        { text: "View Cart", onPress: () => router.push("/(tabs)/Cart") },
      ]
    );
  };

  const incrementQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#ff69b4" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Product Image */}
      <View style={{ position: "relative" }}>
        <Image
          source={{ uri: product.image_link }}
          style={{
            width: "100%",
            height: 400,
            backgroundColor: "#f2f2f2",
          }}
          resizeMode="contain"
        />

        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            position: "absolute",
            top: 40,
            left: 20,
            backgroundColor: "rgba(255,255,255,0.9)",
            padding: 10,
            borderRadius: 25,
          }}
        >
          <Text style={{ fontSize: 20 }}>←</Text>
        </TouchableOpacity>

        {/* Favorite Button */}
        <TouchableOpacity
          onPress={handleToggleFavorite}
          style={{
            position: "absolute",
            top: 40,
            right: 20,
            backgroundColor: favorite ? "#ff69b4" : "rgba(255,255,255,0.9)",
            padding: 12,
            borderRadius: 25,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
            elevation: 5,
          }}
        >
          <Text style={{ fontSize: 24 }}>{favorite ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>

        {/* In Cart Badge */}
        {inCart && (
          <View
            style={{
              position: "absolute",
              bottom: 20,
              right: 20,
              backgroundColor: "#4CAF50",
              paddingHorizontal: 15,
              paddingVertical: 8,
              borderRadius: 20,
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>
              🛒 {cartQuantity} in cart
            </Text>
          </View>
        )}
      </View>

      {/* Product Details */}
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 14, color: "#888", marginBottom: 5 }}>
          {product.brand}
        </Text>
        <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10 }}>
          {product.name}
        </Text>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#ff69b4",
            marginBottom: 20,
          }}
        >
          ${product.price}
        </Text>

        {/* Category */}
        {product.category && (
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 8 }}>
              Category
            </Text>
            <Text style={{ fontSize: 14, color: "#555" }}>
              {product.category}
            </Text>
          </View>
        )}

        {/* Description */}
        {product.description && (
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 8 }}>
              Description
            </Text>
            <Text style={{ fontSize: 14, color: "#555", lineHeight: 22 }}>
              {product.description}
            </Text>
          </View>
        )}

        {/* Colors */}
        {product.product_colors && product.product_colors.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 8 }}>
              Available Colors ({product.product_colors.length})
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {product.product_colors.map((color, index) => (
                <View
                  key={index}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: color.hex_value,
                    marginRight: 10,
                    marginBottom: 10,
                    borderWidth: 1,
                    borderColor: "#ddd",
                  }}
                />
              ))}
            </View>
          </View>
        )}

        {/* Quantity Selector */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 8 }}>
            Quantity
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#f5f5f5",
              borderRadius: 10,
              padding: 5,
              alignSelf: "flex-start",
            }}
          >
            <TouchableOpacity
              onPress={decrementQuantity}
              style={{
                backgroundColor: "#fff",
                width: 40,
                height: 40,
                borderRadius: 8,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>−</Text>
            </TouchableOpacity>

            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                marginHorizontal: 20,
                minWidth: 30,
                textAlign: "center",
              }}
            >
              {quantity}
            </Text>

            <TouchableOpacity
              onPress={incrementQuantity}
              style={{
                backgroundColor: "#fff",
                width: 40,
                height: 40,
                borderRadius: 8,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Add to Cart Button */}
        <TouchableOpacity
          onPress={handleAddToCart}
          style={{
            backgroundColor: "#ff69b4",
            padding: 18,
            borderRadius: 12,
            alignItems: "center",
            marginTop: 20,
            flexDirection: "row",
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: "bold",
              marginRight: 10,
            }}
          >
            Add to Cart
          </Text>
          <Text style={{ fontSize: 20 }}>🛒</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
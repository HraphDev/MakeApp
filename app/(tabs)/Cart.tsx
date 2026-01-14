import { useRouter } from "expo-router";
import {
    Alert,
    FlatList,
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useCart } from "../../contexts/CartContext";

export default function CartScreen() {
  const router = useRouter();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
    totalItems,
  } = useCart();

  const handleRemove = (id: number, name: string) => {
    Alert.alert("Remove Item", `Remove "${name}" from cart?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => removeFromCart(id),
      },
    ]);
  };

  const handleClearCart = () => {
    Alert.alert(
      "Clear Cart",
      "Are you sure you want to remove all items from your cart?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: () => clearCart(),
        },
      ]
    );
  };

  const handleCheckout = () => {
    Alert.alert(
      "Checkout",
      `Total: $${totalPrice.toFixed(2)}\n\nProceed to checkout?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Checkout",
          onPress: () => {
            Alert.alert("Success! 🎉", "Order placed successfully!");
            clearCart();
          },
        },
      ]
    );
  };

  if (cartItems.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
          backgroundColor: "#fff",
        }}
      >
        <Text style={{ fontSize: 80, marginBottom: 20 }}>🛒</Text>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: "#333",
            marginBottom: 10,
          }}
        >
          Your cart is empty
        </Text>
        <Text style={{ fontSize: 14, color: "#aaa", marginBottom: 30 }}>
          Add some products to get started!
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/")}
          style={{
            backgroundColor: "#ff69b4",
            paddingHorizontal: 30,
            paddingVertical: 15,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
            Start Shopping
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: "#fff",
          padding: 15,
          borderBottomWidth: 1,
          borderBottomColor: "#eee",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>
            🛒 Shopping Cart ({totalItems})
          </Text>
          <TouchableOpacity onPress={handleClearCart}>
            <Text style={{ color: "#ff4444", fontSize: 14 }}>Clear All</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Cart Items */}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#fff",
              marginBottom: 10,
              borderRadius: 12,
              padding: 12,
              flexDirection: "row",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 2,
              elevation: 2,
            }}
          >
            {/* Product Image */}
            <TouchableOpacity
              onPress={() => router.push(`/product/${item.id}`)}
            >
              <Image
                source={{ uri: item.image_link }}
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: 8,
                  backgroundColor: "#f2f2f2",
                }}
                resizeMode="contain"
              />
            </TouchableOpacity>

            {/* Product Details */}
            <View style={{ flex: 1, marginLeft: 12, justifyContent: "space-between" }}>
              <View>
                <Text style={{ fontSize: 12, color: "#888", marginBottom: 2 }}>
                  {item.brand}
                </Text>
                <Text
                  style={{ fontSize: 15, fontWeight: "600", marginBottom: 4 }}
                  numberOfLines={2}
                >
                  {item.name}
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    color: "#ff69b4",
                  }}
                >
                  ${item.price}
                </Text>
              </View>

              {/* Quantity Controls */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 8,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "#f5f5f5",
                    borderRadius: 8,
                    padding: 2,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{
                      width: 30,
                      height: 30,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ fontSize: 16, fontWeight: "bold" }}>−</Text>
                  </TouchableOpacity>

                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "bold",
                      marginHorizontal: 12,
                    }}
                  >
                    {item.quantity}
                  </Text>

                  <TouchableOpacity
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{
                      width: 30,
                      height: 30,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ fontSize: 16, fontWeight: "bold" }}>+</Text>
                  </TouchableOpacity>
                </View>

                {/* Remove Button */}
                <TouchableOpacity
                  onPress={() => handleRemove(item.id, item.name)}
                  style={{
                    padding: 8,
                  }}
                >
                  <Text style={{ color: "#ff4444", fontSize: 20 }}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      {/* Footer with Total */}
      <View
        style={{
          backgroundColor: "#fff",
          padding: 20,
          borderTopWidth: 1,
          borderTopColor: "#eee",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 15,
          }}
        >
          <Text style={{ fontSize: 16, color: "#666" }}>Subtotal:</Text>
          <Text style={{ fontSize: 16, fontWeight: "600" }}>
            ${totalPrice.toFixed(2)}
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Total:</Text>
          <Text
            style={{ fontSize: 20, fontWeight: "bold", color: "#ff69b4" }}
          >
            ${totalPrice.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleCheckout}
          style={{
            backgroundColor: "#ff69b4",
            padding: 18,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
            Checkout (${totalPrice.toFixed(2)})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
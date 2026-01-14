import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useProducts } from "../../../hooks/useProducts";
import { useState } from "react";

export default function EditProduct() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { products, updateProduct } = useProducts();

  const product = products.find((p) => p.id.toString() === id);

  const [name, setName] = useState(product?.name || "");
  const [brand, setBrand] = useState(product?.brand || "");
  const [price, setPrice] = useState(product?.price || "");

  if (!product) {
    return <Text style={{ padding: 20 }}>Product not found</Text>;
  }

  const submit = async () => {
    await updateProduct(product.id, {
      name,
      brand,
      price,
    });
    router.back();
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontWeight: "bold", marginBottom: 5 }}>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          padding: 12,
          borderRadius: 10,
          marginBottom: 10,
        }}
      />

      <Text style={{ fontWeight: "bold", marginBottom: 5 }}>Brand</Text>
      <TextInput
        value={brand}
        onChangeText={setBrand}
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          padding: 12,
          borderRadius: 10,
          marginBottom: 10,
        }}
      />

      <Text style={{ fontWeight: "bold", marginBottom: 5 }}>Price</Text>
      <TextInput
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          padding: 12,
          borderRadius: 10,
        }}
      />

      <TouchableOpacity
        onPress={submit}
        style={{
          backgroundColor: "#ff69b4",
          padding: 15,
          borderRadius: 12,
          marginTop: 20,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}>
          Save Changes
        </Text>
      </TouchableOpacity>
    </View>
  );
}

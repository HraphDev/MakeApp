import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { useProducts } from "../../hooks/useProducts";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function AddProduct() {
  const { addProduct } = useProducts();
  const router = useRouter();

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");

  const submit = async () => {
    await addProduct({
      name,
      brand,
      price: "0",
      image_link: "https://via.placeholder.com/300",
    });
    router.back();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Name" onChangeText={setName} />
      <TextInput placeholder="Brand" onChangeText={setBrand} />

      <TouchableOpacity
        onPress={submit}
        style={{
          backgroundColor: "#ff69b4",
          padding: 15,
          borderRadius: 10,
          marginTop: 20,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Save Product
        </Text>
      </TouchableOpacity>
    </View>
  );
}

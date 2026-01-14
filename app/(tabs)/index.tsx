import { View, Text, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#fce4ec",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
        }}
        style={{
          width: "100%",
          height: 220,
          borderRadius: 20,
          marginBottom: 20,
        }}
      />

      <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center" }}>
        Welcome to MakeupApp 💄
      </Text>

      <Text
        style={{
          textAlign: "center",
          marginVertical: 10,
          color: "#555",
        }}
      >
        Discover, manage and customize your makeup products easily.
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/products")}
        style={{
          backgroundColor: "#ff69b4",
          paddingHorizontal: 30,
          paddingVertical: 12,
          borderRadius: 30,
          marginTop: 20,
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Explore Products
        </Text>
      </TouchableOpacity>
    </View>
  );
}

import { View, Text, Image } from "react-native";

export default function AboutScreen() {
  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/3534/3534067.png",
        }}
        style={{ width: 120, height: 120, marginBottom: 20 }}
      />

      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Makeup Store 💄
      </Text>

      <Text
        style={{
          textAlign: "center",
          marginTop: 10,
          color: "#555",
          lineHeight: 20,
        }}
      >
        This app allows you to explore makeup products, save your
        favorites, and discover beauty brands using a public API.
      </Text>

      <Text style={{ marginTop: 20, color: "#999" }}>
        Built with ❤️ using Expo & React Native
      </Text>
    </View>
  );
}

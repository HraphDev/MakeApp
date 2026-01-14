import { View, Text, FlatList, Image } from "react-native";
import { useFavorites } from "../../contexts/FavoritesContext";
import CatalogProductCard from "../../components/CatalogProductCard";

export default function FavoritesScreen() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/4076/4076549.png",
          }}
          style={{ width: 120, height: 120, marginBottom: 20 }}
        />
        <Text style={{ fontSize: 18, color: "#777", textAlign: "center" }}>
          💔 No favorites yet
        </Text>
        <Text style={{ fontSize: 14, color: "#aaa", marginTop: 10 }}>
          Add some products you love to see them here!
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          margin: 15,
          color: "#ff69b4",
        }}
      >
        ❤️ Favorites ({favorites.length})
      </Text>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        renderItem={({ item }) => <CatalogProductCard item={item} />}
      />
    </View>
  );
}

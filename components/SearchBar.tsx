import { View, TextInput } from "react-native";

export default function SearchBar({ value, onChange }: any) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 14,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginBottom: 15,
        elevation: 3,
      }}
    >
      <TextInput
        placeholder="Search makeup products 💄"
        value={value}
        onChangeText={onChange}
      />
    </View>
  );
}

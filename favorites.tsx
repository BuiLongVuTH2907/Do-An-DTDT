import { useContext } from "react";
import { FlatList, Text, View } from "react-native";
import { FavoritesContext } from "../../context/FavoritesContext";

export default function Favorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Favorites loading...</Text>
      </View>
    );
  }

  const favorites = context.favorites;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text>{item.name}</Text>}
      />
    </View>
  );
}

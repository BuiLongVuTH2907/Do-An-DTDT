import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";

import HotelCard from "../../components/HotelCard";
import { getHotels } from "../../services/hotelService";

export default function Home() {
  const [hotels, setHotels] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    loadHotels();
  }, []);

  const loadHotels = async () => {
    const data = await getHotels();
    setHotels(data);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={hotels}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HotelCard
            hotel={item}
            onPress={() => router.push(`/hotel/${item.id}` as any)}
          />
        )}
      />
    </View>
  );
}

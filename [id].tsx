import { useLocalSearchParams } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { db } from "../../services/firebase";

export default function HotelDetail() {
  const { id } = useLocalSearchParams();

  const [hotel, setHotel] = useState<any>(null);

  useEffect(() => {
    loadHotel();
  }, []);

  const loadHotel = async () => {
    const ref = doc(db, "hotels", String(id));

    const snap = await getDoc(ref);

    if (snap.exists()) {
      setHotel({
        id: snap.id,
        ...snap.data(),
      });
    }
  };

  if (!hotel) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: hotel.image }} style={styles.image} />

      <Text style={styles.name}>{hotel.name}</Text>

      <Text style={styles.location}>{hotel.location}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: 250,
    borderRadius: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    color: "#000",
  },

  location: {
    marginTop: 5,
    color: "#555",
  },
});

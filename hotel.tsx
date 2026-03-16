import { Ionicons } from "@expo/vector-icons";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Hotel() {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: "https://picsum.photos/600/350" }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.name}>Hanoi Luxury Hotel</Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={18} color="#FFD700" />
          <Text style={styles.rating}>4.6 Excellent</Text>
        </View>

        <Text style={styles.location}>📍 Old Quarter, Hanoi</Text>

        <Text style={styles.desc}>
          Khách sạn sang trọng nằm ngay trung tâm Hà Nội, gần phố cổ và các địa
          điểm du lịch nổi tiếng. Khách sạn có hồ bơi, spa, nhà hàng và phòng
          nghỉ cao cấp với view thành phố.
        </Text>

        <Text style={styles.section}>Tiện nghi</Text>

        <View style={styles.amenities}>
          <Text>🏊 Hồ bơi</Text>
          <Text>📶 Wifi miễn phí</Text>
          <Text>🍽 Nhà hàng</Text>
          <Text>🚗 Bãi đỗ xe</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price}>1.200.000đ / đêm</Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Đặt phòng</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5F8",
  },

  image: {
    width: "100%",
    height: 260,
  },

  content: {
    padding: 20,
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FF6B9A",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  rating: {
    marginLeft: 5,
    fontWeight: "bold",
  },

  location: {
    marginTop: 5,
    color: "#666",
  },

  desc: {
    marginTop: 15,
    lineHeight: 22,
    color: "#444",
  },

  section: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
    color: "#FF6B9A",
  },

  amenities: {
    marginTop: 10,
    gap: 5,
  },

  priceRow: {
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF4F81",
  },

  button: {
    backgroundColor: "#FF6B9A",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});

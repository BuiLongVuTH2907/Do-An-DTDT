import { signOut } from "firebase/auth";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { auth } from "../../services/firebase";

export default function Profile() {
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <Text style={styles.email}>{auth.currentUser?.email}</Text>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
  },

  email: {
    marginTop: 10,
    color: "#000",
  },

  button: {
    backgroundColor: "#ff4da6",
    padding: 12,
    marginTop: 20,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
  },
});

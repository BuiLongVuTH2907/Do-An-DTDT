import { Stack } from "expo-router";
import { FavoritesProvider } from "../context/FavoritesContext";

export default function RootLayout() {
  return (
    <FavoritesProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="hotel/[id]" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack>
    </FavoritesProvider>
  );
}

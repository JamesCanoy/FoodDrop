import { Stack } from "expo-router";
import FoodProvider from "../contexts/FoodContext";

export default function RootLayout() {
  return (
    <FoodProvider>
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index"/>
      <Stack.Screen name="signup"/>
      <Stack.Screen name="tabs"/>
    </Stack>
    </FoodProvider>
  )
}

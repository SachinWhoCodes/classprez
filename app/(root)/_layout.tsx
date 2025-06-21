import { Stack } from "expo-router";

export default function Layout() {
  return <Stack>
    <Stack.Screen name='food'></Stack.Screen>
    <Stack.Screen name='rooms'></Stack.Screen>
    <Stack.Screen name='your-orders'></Stack.Screen>
  </Stack>;
}

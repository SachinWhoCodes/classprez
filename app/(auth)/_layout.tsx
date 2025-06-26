import { Stack } from "expo-router";
import { AuthContextProvider } from '../../context/authContext';

export default function Layout() {
  return (
    <AuthContextProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </AuthContextProvider>
  );
}
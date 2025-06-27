import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { AuthContextProvider, useAuth } from '../../context/authContext';

function AuthLayout() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (isAuthenticated === undefined) return; // Wait for auth state to resolve

    // If authenticated, redirect to main app page
    if (isAuthenticated) {
      router.replace("/(root)/(tabs)/account"); 
      console.log("User is authenticated, redirecting to main app page");
    }
    // If not authenticated, stay in (auth) stack (welcome, sign-in, sign-up)
  }, [isAuthenticated, segments]);

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function Layout() {
  return (
    <AuthContextProvider>
      <AuthLayout />
    </AuthContextProvider>
  );
}
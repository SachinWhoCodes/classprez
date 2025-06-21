import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { AuthContextProvider, useAuth } from '../../context/authContext';


const MainLayout = () => {
  const {isAutheticated} = useAuth();
  const segments = useSegments();
  const router = useRouter();
  useEffect(() =>{
    // check if user is authenticated or not
    if(isAutheticated){
      router.replace('/(root)/(tabs)/food');
    }
  }, [isAutheticated])

  return (
    <Stack screenOptions={{headerShown:false}}>
      <Stack.Screen name='welcome'/>
      <Stack.Screen name='sign-in'/>
      <Stack.Screen name='sign-up'/>
    </Stack>
  );
}


export default function Layout() {
  return (
    <AuthContextProvider>
        <MainLayout />
    </AuthContextProvider>
  );
}

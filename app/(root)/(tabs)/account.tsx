import icons from "@/constants/icons";
import { useAuth } from "@/context/authContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Image, Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const Account = () => {

    const {logout} = useAuth();

    const [user, setUser] = useState({
        name: "Guest",
        email: "your@mail.com",
        phone: "0000000000",
        userId: "abc_userId"
    })

    const handleLogout = () => {
        logout();
        router.push('/(auth)/welcome');
    }

    useEffect(() => {
        const fetchUserFromLocalStorage = async () => {
            try{
                const userDataFromLocalStorage = await AsyncStorage.getItem("userData");
                if(userDataFromLocalStorage){
                    const userData = JSON.parse(userDataFromLocalStorage);
                    setUser({
                        name: userData.username || "Guest",
                        email: userData.email || "your@mail.com",
                        phone: userData.phone || "0000000000",
                        userId: userData.userId || "abc_userId"
                    })
                }
            } catch(e){
                console.log("Error fetching user data from local storage", e);  
            }
        }
        fetchUserFromLocalStorage();
    },[])

    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full bg-gray-100">

            <View className="w-full flex flex-col justify-start items-start">
                <View className="w-full p-3 min-h-4 bg-white">
                    <View className="w-full flex-row justify-center mt-4 mb-5">
                        <Text className="text-black font-rubik-medium text-[16px]">Your Account</Text>
                    </View>
                    <View className="w-full rounded-t-3xl bg-orange-400 p-4 flex-col justify-start items-start">
                        <View className="w-full flex-col justify-start items-start mb-10">
                            <Text className="text-[16px] font-rubik-medium text-white">{user.phone}</Text>
                            <Text className="font-rubik-light text-[14px] text-white">{user.email}</Text>
                        </View>
                        <View className="w-full flex-row justify-between items-center">
                            {/* <Text className="font-rubik-light text-[14px] text-white">{user.userId}</Text> */}
                        </View>
                    </View>
                    <View className="w-full min-h-20 bg-orange-400 rounded-b-full flex-col justify-center items-center">
                        <Text className="text-[20px] font-rubik-medium text-white">{user.name}</Text>
                    </View>
                </View>
                <View className="w-full min-h-20 bg-white rounded-b-full flex-col justify-center items-center">
                    <Text className="text-[14px] font-rubik-light text-gray-400">Version 1.1.2</Text>
                </View>

                {/* buttons */}

                <View className="w-full p-4 mt-5 flex-col justify-start items-start gap-4">
                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black w-full" onPress={() => router.push("/(root)/cart")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Cart</Text>
                            <Image source={icons.cutlery}  className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => Alert.alert("Contact Us", "You can call us directly at +91 9755300244")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Contact Us</Text>
                            <Image source={icons.phone} className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => router.push("/(root)/(tabs)/your-orders")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Order History</Text>
                            <Image source={icons.wallet} className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => Linking.openURL("https://atomiqweb.shop/kankane/privacy-policy.html")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Privacy Policy</Text>
                            <Image source={icons.shield} className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>


                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => Linking.openURL("https://atomiqweb.shop/kankane/terms-and-conditions.html")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Terms & Conditions</Text>
                            <Image source={icons.info} className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>
                </View>

                <View className="w-full p-4 flex-col justify-start items-center mt-7 mb-40">
                    <TouchableOpacity onPress={handleLogout}>
                        <Text className="text-lg font-rubik-medium text-gray-400">Logout</Text>
                    </TouchableOpacity>
                    <Text className="text-[9px] font-rubik-light text-gray-400 mt-1">{user.userId}</Text>
                </View>
                
                {user.email === "kankanehotelsandrestaurant@gmail.com"
                ? <View className="w-full p-4 flex-col justify-start items-center mt-7 mb-40">
                    <TouchableOpacity onPress={() => router.push('/(admin)/admin')}>
                        <Text className="text-lg font-rubik-medium text-gray-400">Admin Panel 2</Text>
                    </TouchableOpacity>
                    <Text className="text-[9px] font-rubik-light text-gray-400 mt-1">Enter</Text>
                </View>
                : <View className="w-full p-4 flex-col justify-start items-center mt-7 mb-40">
                    <Text className="text-[9px] font-rubik-light text-gray-400 mt-1">We Will Miss You, if you logout</Text>
                </View>}
                
            </View>
            </ScrollView>
        </SafeAreaView>
    );
}

export default Account
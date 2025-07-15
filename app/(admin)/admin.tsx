import icons from "@/constants/icons";
import { router } from "expo-router";
import { doc, setDoc } from 'firebase/firestore';
import { useEffect } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from '../../firebaseConfig';
import { registerForPushNotificationsAsync } from './notifications';

export default function Admin(){

    useEffect(() => {
     registerForPushNotificationsAsync().then(token => {
        console.log("Expo Push Token:", token);
        if (token) {
            setDoc(doc(db, "admins", "admin1"), {
            expoPushToken: token,
            }).then(() => {
            console.log("Admin doc successfully written!" + token);
            }).catch((err) => {
            console.error("Error writing document: ", err);
            });
        } else {
            console.log("No token received");
        }
        });

    }, []);

    return(
        <SafeAreaView className="flex-1 bg-white">
        <ScrollView>
            <View className="w-full bg-white mb-4">
                <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
                    <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                        <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
                    </TouchableOpacity>
                    <Text className="text-[18px] font-rubik-bold text-black justify-center">Admin Panel</Text>
                </View>
            </View>
            <View className="w-full mt-4 p-4 flex-col justify-start items-center gap-4">


                <TouchableOpacity className="w-full p-4 rounded-md bg-yellow-400 flex-row justify-center items-center" onPress={() => router.push('/(admin)/listen-orders')}>
                    <Text className="text-black font-rubik-bold">Listen Live Food Orders</Text>
                </TouchableOpacity>

                <TouchableOpacity className="w-full p-4 rounded-md bg-yellow-400 flex-row justify-center items-center" onPress={() => router.push('/(admin)/order-history')}>
                    <Text className="text-black font-rubik-bold">Order History</Text>
                </TouchableOpacity>


                <TouchableOpacity className="w-full p-4 rounded-md bg-yellow-400 flex-row justify-center items-center" onPress={() => router.push('/(admin)/view-users')}>
                    <Text className="text-black font-rubik-bold">Users</Text>
                </TouchableOpacity>


                <TouchableOpacity className="w-full p-4 rounded-md bg-danger flex-row justify-center items-center" onPress={() => router.push('/(admin)/manage-rooms')}>
                    <Text className="text-white font-rubik-bold">Maintanance Billing</Text>
                </TouchableOpacity>

                <TouchableOpacity className="w-full p-4 rounded-md bg-orange-500 flex-row justify-center items-center" onPress={() => router.push('/(admin)/manage-rooms')}>
                    <Text className="text-white font-rubik-bold">Manage Rooms</Text>
                </TouchableOpacity>

                <TouchableOpacity className="w-full p-4 rounded-md bg-orange-500 flex-row justify-center items-center" onPress={() => router.push('/(admin)/add-room')}>
                    <Text className="text-white font-rubik-bold">Add Rooms</Text>
                </TouchableOpacity>

                <TouchableOpacity className="w-full p-4 rounded-md bg-orange-500 flex-row justify-center items-center" onPress={() => router.push('/(admin)/add-food')}>
                    <Text className="text-white font-rubik-bold">Add Food</Text>
                </TouchableOpacity>

                <TouchableOpacity className="w-full p-4 rounded-md bg-gray-600 flex-row justify-center items-center" onPress={() => router.push('/(root)/(tabs)/food')}>
                    <Text className="text-white font-rubik-bold">Open App</Text>
                </TouchableOpacity>
            </View>

            {/* <View className="w-full p-4 flex-col justify-start items-center mt-7">
                <View className="bg-white w-full p-4 rounded-lg ">
                    <Text className="text-[16px] font-rubik-bold">Facing any issue? Contact Developer</Text>
                    <View className="w-full flex-col justify-start items-center gap-2 mt-6">
                        <View className="flex-row justify-between w-full items-center">
                            <Text className="text-lg font-rubik-medium">Name: </Text>
                            <Text className="text-lg font-rubik-medium">Sachin Verma</Text>
                        </View>

                        <View className="flex-row justify-between w-full items-center">
                            <Text className="text-lg font-rubik-medium">Phone: </Text>
                            <Text className="text-lg font-rubik-medium">+91 9691600315</Text>
                        </View>

                        <View className="flex-row justify-between w-full items-center">
                            <Text className="text-lg font-rubik-medium">Email: </Text>
                            <Text className="text-lg font-rubik-medium">sachinwhocodes@gmail.com</Text>
                        </View>
                    </View>
                </View>
            </View> */}
        </ScrollView>
        </SafeAreaView>
    );
}
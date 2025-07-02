import { router } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";


export default function OrderSuccess(){
    return (
         <SafeAreaView className="h-full w-full bg-white">
            <View className="w-full h-[100%] flex-col justify-center items-center bg-orange-400">
                <Text className="text-white font-rubik-bold text-[25px]">Order Placed</Text>
                <View className="w-full mt-4 p-4">
                    <TouchableOpacity className="w-full p-4 rounded-md bg-white flex-row justify-center items-center" onPress={() => router.push('/(root)/(tabs)/rooms')}>
                        <Text className="text-orange-400 font-rubik-bold">View Your Orders</Text>
                    </TouchableOpacity>
                </View>
            </View>
         </SafeAreaView>
    );
}
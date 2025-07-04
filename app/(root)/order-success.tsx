import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';


export default function OrderSuccess(){
    return (
         <SafeAreaView className="h-full w-full bg-white">
            <View className="w-full h-[100%] flex-col justify-center items-center bg-orange-400">
                <Text className="text-white font-rubik-bold text-[25px]">Order Placed</Text>
                <Text className="text-white font-rubik-bold text-[18px] mt-4">Will be delivered within 30 mins</Text>
                <View className="w-full mt-6 p-4">
                    <TouchableOpacity className="w-full p-4 rounded-md bg-white flex-row justify-center items-center" onPress={() => router.push('/(root)/(tabs)/your-orders')}>
                        <Text className="text-orange-400 font-rubik-bold">View Your Orders</Text>
                    </TouchableOpacity>
                </View>
            </View>
         </SafeAreaView>
    );
}
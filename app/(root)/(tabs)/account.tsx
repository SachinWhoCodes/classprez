import icons from "@/constants/icons";
import { useAuth } from "@/context/authContext";
import { router } from "expo-router";
import { Image, Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const Account = () => {

    const {logout, user} = useAuth();

    const handleLogout = () => {
        logout();
        router.push('/(auth)/welcome');
    }


    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full bg-gray-100">

            <View className="w-full flex flex-col justify-start items-start">
                <View className="w-full p-3 min-h-4 bg-white">
                    <View className="w-full flex-row justify-center mt-4 mb-5">
                        <Text className="text-black font-rubik-medium text-[16px]">Your Account</Text>
                    </View>
                    <View className="w-full rounded-t-3xl bg-black p-4 flex-col justify-start items-start">
                        <View className="w-full flex-col justify-start items-start mb-10">
                            <Text className="text-[16px] font-rubik-medium text-white">{user?.phone || "Hi!"}</Text>
                            <Text className="font-rubik-light text-[14px] text-white">{user?.email || "How are you!!"}</Text>
                        </View>
                        <View className="w-full flex-row justify-between items-center">
                            {/* <Text className="font-rubik-light text-[14px] text-white">{user.userId}</Text> */}
                        </View>
                    </View>
                    <View className="w-full min-h-20 bg-black rounded-b-full flex-col justify-center items-center">
                        {user.isPremium? 
                        <Text className="text-[20px] font-rubik-medium text-yellow-300">{user?.username || "Buddy"}</Text>:
                        <Text className="text-[20px] font-rubik-medium text-white">{user?.username || "Buddy"}</Text>}
                        {user?.isPremium?
                        <Text className="text-yellow-300 font-rubik-medium text-sm">Premium Activated</Text>:""}
                    </View>
                </View>
                <View className="w-full min-h-20 bg-white rounded-b-full flex-col justify-center items-center">
                    <Text className="text-[14px] font-rubik-light text-gray-400">Version 1.8.2</Text>
                </View>

                {/* buttons */}

                <View className="w-full p-4 mt-5 flex-col justify-start items-start gap-4">
                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black w-full" onPress={() => router.push('/(root)/go-premium')}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Premium</Text>
                            <Image source={icons.star}  className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => Linking.openURL("https://www.acadable.com/classprez/contact.html")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Contact Us</Text>
                            <Image source={icons.phone} className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => Linking.openURL("https://www.acadable.com/classprez/feedback.html")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Feedback</Text>
                            <Image source={icons.people} className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => Linking.openURL("https://www.acadable.com/classprez/")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Project Details</Text>
                            <Image source={icons.info} className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => Linking.openURL("https://www.acadable.com/classprez/privacy-policy.html")}>
                        <View className="w-full flex-row justify-between items-center">
                            <Text className="font-rubik-medium text-[16px]">Privacy Policy</Text>
                            <Image source={icons.shield} className="w-8 h-8"/>
                        </View>
                    </TouchableOpacity>


                    <TouchableOpacity className="py-5 px-5 bg-white rounded-lg shadow-black-200 w-full" onPress={() => Linking.openURL("https://www.acadable.com/classprez/terms-and-conditions.html")}>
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
                
            
                
            </View>
            </ScrollView>
        </SafeAreaView>
    );
}

export default Account
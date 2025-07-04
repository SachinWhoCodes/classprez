import icons from '@/constants/icons'
import images from '@/constants/images'
import { router } from 'expo-router'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Welcome = () => {
    const handleLogin = () => {
        router.push("/sign-in");
    }

    return (
        <SafeAreaView className='bg-white flex-1'>
            <ScrollView contentContainerClassName='h-full'>
                <Image source={images.onboarding} className='w-full h-4/6' resizeMode='contain'/>

                <View className='px-10'>
                    <Text className='text-base text-center uppercase font-rubik text-black-200'>Welcome To Hotel Kankane</Text>

                    <Text className='text-3xl font-rubik-bold text-black-300 text-center mt-2'>We Deliver The Taste{"\n"}
                        <Text className='text-orange-500'>You Love</Text>
                    </Text>

                    <Text className='text-lg font-rubik text-black-200 text-center mt-12'>Order Food . Book Rooms</Text>
                    
                    <TouchableOpacity className='bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5' onPress={handleLogin}>
                        <View className='flex flex-row items-center justify-center gap-5'>
                            <Image
                                source={icons.google}
                                className='w-5 h-5'
                                resizeMode='contain'
                            />
                            <Text className='text-lg font-rubik-medium text-black-300'>Continue To Kankane</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Welcome

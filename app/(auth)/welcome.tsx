import icons from '@/constants/icons'
import images from '@/constants/images'
import { router } from 'expo-router'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Welcome = () => {
    const handleLogin = () => {
        router.push("/sign-in");
    }

    return (
        <SafeAreaView className="h-full w-full bg-white">
                <View className=' w-full flex-1 flex flex-col justify-between'>
                <Image source={images.classprezAcadableLogo} className='w-full h-[400px] ' resizeMode='contain'/>

                <View className='flex-1'></View>

                <View className='px-10 pb-[80px]'>
                    <Text className='text-base text-center uppercase font-rubik text-black-200'>Welcome To Classprez</Text>

                    <Text className='text-2xl font-rubik-bold text-black-300 text-center mt-2'>An Open Source Project{"\n"}
                        <Text className='text-orange-500'>By Acadable</Text>
                    </Text>

                    <Text className='text-lg font-rubik text-black-200 text-center mt-12'>Track Classes . Manage Load</Text>
                    
                    <TouchableOpacity className='bg-black shadow-lg shadow-zinc-300 rounded-full w-full py-4 mt-5' onPress={handleLogin}>
                        <View className='flex flex-row items-center justify-center gap-5'>
                            <Image
                                source={icons.heart}
                                className='w-5 h-5'
                                resizeMode='contain'
                            />
                            <Text className='text-lg font-rubik-medium text-white'>Let's Classprez</Text>
                        </View>
                    </TouchableOpacity>
                </View>
                </View>
        </SafeAreaView>
    )
}

export default Welcome

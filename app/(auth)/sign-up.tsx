import icons from '@/constants/icons';
import images from '@/constants/images';
import { router } from 'expo-router';
import { Image, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';


const SignUp = () => {

    const takeToSignIn = () => {
        router.push("/(auth)/sign-in");
    }

    return (
        <SafeAreaView className='bg-white  flex-1 w-full'>
            <ScrollView contentContainerClassName='flex1'>
                <View className='flex-col w-full justify-start items-center p-[20px]'>
                    

                    <View className='w-[97%]'>
                        <Text className='text-center font-rubik-bold text-orange-400 text-[35px] mb-[25px]'>Signup</Text>
                        
                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                            <Image source={icons.person} className='h-[25px] w-[25px]'/>
                            <TextInput className='flex-1 font-rubik text-[15px] p-[5px] items-center' placeholder='Enter Your Name' ></TextInput>
                        </View>

                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                            <Image source={icons.person} className='h-[25px] w-[25px]'/>
                            <TextInput className='flex-1 font-rubik text-[15px] p-[5px] items-center' placeholder='Enter Your Email' ></TextInput>
                        </View>

                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                            <Image source={icons.person} className='h-[25px] w-[25px]'/>
                            <TextInput className='flex-1 font-rubik text-[15px] p-[5px] items-center' placeholder='Create a password' ></TextInput>
                        </View>

                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px]'>
                            <Image source={icons.dog} className='h-[25px] w-[25px]'/>
                            <TextInput className='flex-1 font-rubik text-[15px] p-[5px] items-center' placeholder='Confirm password' ></TextInput>
                        </View>

                        <TouchableOpacity className='bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10'>
                            <View className='flex flex-row items-center justify-center gap-5'>
                                <Image
                                    source={icons.star}
                                    className='w-5 h-5'
                                    resizeMode='contain'
                                />
                                <Text className='text-lg font-rubik-medium text-black-300'>Signup to Kankane</Text>
                            </View>
                        </TouchableOpacity>

                        <Text className='text-danger text-right mt-[20px] w-full'>Privacy Policy & Terms</Text>

                        <Text className='mt-10 w-full text-center text-[20px] text-gray-200 font-rubik-medium'>OR</Text>

                        <TouchableOpacity className='bg-orange-100 shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' onPress={takeToSignIn}>
                            <View className='flex flex-row items-center justify-center gap-5'>
                                <Image
                                    source={icons.people}
                                    className='w-5 h-5'
                                    resizeMode='contain'
                                />
                                <Text className='text-lg font-rubik-medium text-black-300'>Exixting User? Login</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <Image source={images.map} className='w-[90%] h-auto mt-[10px]' resizeMode='contain' />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

export default SignUp
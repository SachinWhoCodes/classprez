import icons from '@/constants/icons';
import images from '@/constants/images';
import { useAuth } from '@/context/authContext';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignIn(){

    const [isLoading, setLoading] = useState(false);
    const {login} = useAuth();

    const emailRef = useRef("");
    const passwordRef = useRef("");

    const takeToSignUp = () => {
        router.push("/sign-up");
    }

    const handleLogin = async () => {
        setLoading(true);

        if(!emailRef.current || !passwordRef.current){
            Alert.alert('Hey Buddy!',"Please fill all the fields!");
            setLoading(false);
            return;
        }

        const response = await login(emailRef.current, passwordRef.current);
        setLoading(false);
        console.log(response)
        if(!response.success){
            Alert.alert('Sign in', response.msg);
        }
    }

    return (
        <SafeAreaView className='bg-white  flex-1 w-full'>
            <ScrollView contentContainerClassName='flex1'>
                <View className='flex-col w-full justify-start items-center p-[20px] pb-[300px]'>
                    
                    <Image source={images.classprezAcadableLogo} className='w-[90%] h-[300px] mt-[10px] mb-14' resizeMode='contain' />

                    <View className='w-[97%]'>
                        <Text className='text-center font-rubik-bold text-black text-[35px] mb-[25px]'>Login</Text>
                        
                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                            <Image source={icons.person} className='h-[25px] w-[25px]'/>
                            <TextInput 
                                className='flex-1 text-black font-rubik text-[15px] p-[5px] items-center' 
                                placeholder='Enter Your Email' 
                                onChangeText={value => emailRef.current = value}
                                placeholderTextColor='gray'>
                            </TextInput>
                            
                        </View>

                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px]'>
                            <Image source={icons.shield} className='h-[25px] w-[25px]'/>
                            <TextInput 
                                className='flex-1 text-black font-rubik text-[15px] p-[5px] items-center' 
                                placeholder='Enter Your Password' 
                                onChangeText={value => passwordRef.current = value}
                                secureTextEntry
                                placeholderTextColor='gray'>
                            </TextInput>
                        </View>

                        <View>
                            {
                                isLoading? (
                                    <TouchableOpacity className='bg-green-100 shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' onPress={handleLogin}>
                                    <View className='flex flex-row items-center justify-center gap-5'>
                                        <Image
                                            source={icons.star}
                                            className='w-5 h-5'
                                            resizeMode='contain'
                                        />
                                        <Text className='text-lg font-rubik-medium text-black-300'>Processing...</Text>
                                    </View>
                                    </TouchableOpacity>
                                ) : (
                                    <TouchableOpacity className='bg-black shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' onPress={handleLogin}>
                                    <View className='flex flex-row items-center justify-center gap-5'>
                                        <Image
                                            source={icons.star}
                                            className='w-5 h-5'
                                            resizeMode='contain'
                                        />
                                        <Text className='text-lg font-rubik-medium text-white'>Login To Classprez</Text>
                                    </View>
                                    </TouchableOpacity>
                                )
                            }
                        </View>

                        
                        <TouchableOpacity
                        className='w-full flex-row justify-end mt-[20px]'
                        onPress={() => router.push("/(auth)/forgot-password")} 
                        >
                            <Text className='text-danger text-right  w-full'>Forgot Password?</Text>
                        </TouchableOpacity>
                        

                        <Text className='mt-10 w-full text-center text-[20px] text-gray-200 font-rubik-medium'>OR</Text>

                        <TouchableOpacity className='bg-orange-100 shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' onPress={takeToSignUp}>
                            <View className='flex flex-row items-center justify-center gap-5'>
                                <Image
                                    source={icons.people}
                                    className='w-5 h-5'
                                    resizeMode='contain'
                                />
                                <Text className='text-lg font-rubik-medium text-black-300'>New User? Signup</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}


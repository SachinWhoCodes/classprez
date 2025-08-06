import icons from '@/constants/icons';
import images from '@/constants/images';
import { auth } from '@/firebaseConfig';
import { router } from 'expo-router';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useState } from 'react';
import { Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePasswordReset = async () => {
    if (!email) {
      Alert.alert("Missing email", "Please enter your email address.");
      return;
    }

    try {
      setIsLoading(true);
      await sendPasswordResetEmail(auth, email);
      Alert.alert("Success", "Password reset email sent!");
      router.push('/sign-in');
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className='bg-white  flex-1 w-full'>
                <ScrollView contentContainerClassName='flex1'>
                    <View className='flex-col w-full justify-start items-center p-[20px]'>
                        
    
                        <View className='w-[97%]'>
                            <Text className='text-center font-rubik-bold text-danger text-[25px] mb-[25px]'>Account Recovery</Text>
                            
                            <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                                <Image source={icons.person} className='h-[25px] w-[25px]'/>
                                <TextInput 
                                    className='flex-1 text-black font-rubik text-[15px] p-[5px] items-center' 
                                    placeholder='Enter Your Email' 
                                    onChangeText={setEmail}
                                    autoCapitalize="none"
                                    placeholderTextColor='gray'>
                                </TextInput>
                                
                            </View>
    
    
                            <View>
                                {
                                    isLoading? (
                                        <TouchableOpacity className='bg-green-100 shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10'>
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
                                        <TouchableOpacity className='bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' onPress={handlePasswordReset}>
                                        <View className='flex flex-row items-center justify-center gap-5'>
                                            <Image
                                                source={icons.star}
                                                className='w-5 h-5'
                                                resizeMode='contain'
                                            />
                                            <Text className='text-lg font-rubik-medium text-black-300'>Get Password Link</Text>
                                        </View>
                                        </TouchableOpacity>
                                    )
                                }
                            </View>
    
                            
    
                            <Text className='mt-10 w-full text-center text-[20px] text-gray-200 font-rubik-medium'>OR</Text>
    
                            <TouchableOpacity className='bg-orange-100 shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' onPress={() => router.push('/(auth)/sign-in')}>
                                <View className='flex flex-row items-center justify-center gap-5'>
                                    <Image
                                        source={icons.people}
                                        className='w-5 h-5'
                                        resizeMode='contain'
                                    />
                                    <Text className='text-lg font-rubik-medium text-black-300'>Back to Sign-in</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
    
                        <Image source={images.classprezAcadableLogo} className='w-[90%] h-auto mt-[10px]' resizeMode='contain' />
                    </View>
                </ScrollView>
            </SafeAreaView>
  );

}

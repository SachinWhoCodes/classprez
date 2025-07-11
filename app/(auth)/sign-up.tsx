import icons from '@/constants/icons';
import images from '@/constants/images';
import { useAuth } from '@/context/authContext';
import { auth } from '@/firebaseConfig';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';



export default function SignUp(){

    const {register, sendOtp, verifyOtp} = useAuth();
    const [isRegisterClicked, setIsRegisterClicked] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [verificationId, setVerificationId] = useState(null);
    const [otpCode, setOtpCode] = useState('');

    const recaptchaVerifier = useRef(null);

    const emailRef = useRef("");
    const passwordRef = useRef("");
    const phoneRef = useRef("");
    const usernameRef = useRef("");

    const takeToSignIn = () => {
        router.push("/sign-in");
    }

    const handleSignUp = async () => {
        if(!emailRef.current || !passwordRef.current || !phoneRef.current || !usernameRef.current){
            Alert.alert('Hey Buddy, please fill all the details!!');
            return;
        }
        setIsRegisterClicked(true);
        let response = await register(usernameRef.current, emailRef.current, phoneRef.current, passwordRef.current);

        console.log("got result: ", response);
        if(!response.success){
            Alert.alert('Signup ', response.msg);
        }
    }


    const handleSendOtp = async () => {
    if (!emailRef.current || !passwordRef.current || !phoneRef.current || !usernameRef.current) {
      Alert.alert('Hey Buddy, please fill all the details!!');
      return;
    }

    const phone = `+91${phoneRef.current}`;
    const res = await sendOtp(phone, recaptchaVerifier.current);
    if (res.success) {
      setVerificationId(res.verificationId);
      Alert.alert('OTP Sent!', 'Please enter the OTP to continue.');
    } else {
      Alert.alert('Error sending OTP', res.msg);
    }
  };


    const handleVerifyOtpAndRegister = async () => {
    if (!otpCode || !verificationId) {
      Alert.alert('Enter OTP');
      return;
    }

    setIsLoading(true);

    const otpResult = await verifyOtp(verificationId, otpCode);
    if (!otpResult.success) {
      setIsLoading(false);
      Alert.alert('Invalid OTP', otpResult.msg);
      return;
    }

    const result = await register(
      usernameRef.current,
      emailRef.current,
      phoneRef.current,
      passwordRef.current
    );

    setIsLoading(false);

    if (result.success) {
      Alert.alert('Signup Successful!', 'Welcome to Kankane!');
      router.push('/'); // or take to home
    } else {
      Alert.alert('Signup Failed', result.msg);
    }
  };

    return (
        <SafeAreaView className='bg-white  flex-1 w-full'>
            <ScrollView contentContainerClassName='flex1'>
                <View className='flex-col w-full justify-start items-center p-[20px]'>

                    <FirebaseRecaptchaVerifierModal ref={recaptchaVerifier} firebaseConfig={auth.app.options} />
                    

                    <View className='w-[97%]'>
                        <Text className='text-center font-rubik-bold text-orange-400 text-[35px] mb-[25px]'>Signup</Text>
                        
                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                            <Image source={icons.person} className='h-[25px] w-[25px]'/>
                            <TextInput className='text-black flex-1 font-rubik text-[15px] p-[5px] items-center' 
                            placeholder='Enter Your Name' 
                            onChangeText={value => usernameRef.current = value}
                            placeholderTextColor='gray'
                            ></TextInput>
                        </View>

                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                            <Image source={icons.person} className='h-[25px] w-[25px]'/>
                            <TextInput className='flex-1 text-black font-rubik text-[15px] p-[5px] items-center' 
                            placeholder='Enter Your Phone Number' 
                            onChangeText={value => phoneRef.current = value}
                            placeholderTextColor='gray'
                            ></TextInput>
                        </View>

                        {verificationId ? (
                            <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                                <Image source={icons.person} className='h-[25px] w-[25px]'/>
                                <TextInput className='flex-1 text-black font-rubik text-[15px] p-[5px] items-center' 
                                placeholder='Enter OTP' 
                                keyboardType="number-pad"
                                onChangeText={setOtpCode}
                                placeholderTextColor='gray'
                                ></TextInput>
                            </View>
                        ) : null}

                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                            <Image source={icons.person} className='h-[25px] w-[25px]'/>
                            <TextInput className='flex-1 text-black font-rubik text-[15px] p-[5px] items-center' 
                            placeholder='Enter Your Email' 
                            onChangeText={value => emailRef.current = value}
                            placeholderTextColor='gray'
                            ></TextInput>
                        </View>

                        <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-full p-[10px] gap-[10px] mb-[20px]'>
                            <Image source={icons.person} className='h-[25px] w-[25px]'/>
                            <TextInput className='text-black flex-1 font-rubik text-[15px] p-[5px] items-center' 
                            placeholder='Create a password' 
                            onChangeText={value => passwordRef.current = value}
                            secureTextEntry
                            placeholderTextColor='gray'
                            ></TextInput>
                        </View>

                        <TouchableOpacity className='bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' 
                        disabled={isLoading}
                        onPress={verificationId ? handleVerifyOtpAndRegister : handleSendOtp}
                        >
                            <View className='flex flex-row items-center justify-center gap-5'>
                                <Image
                                    source={icons.star}
                                    className='w-5 h-5'
                                    resizeMode='contain'
                                />
                                <Text className="text-lg font-rubik-medium text-black-300">
                                 {isLoading ? 'Processing...' : verificationId ? 'Verify OTP & Signup' : 'Send OTP to Phone'}
                                </Text>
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


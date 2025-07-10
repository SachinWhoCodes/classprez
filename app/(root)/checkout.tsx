import icons from "@/constants/icons";
import { useCart } from "@/context/cartContext";
import { db } from "@/firebaseConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocationContext } from '../../context/locationContext';

export default function CartScreen({ navigation }) {

    const { cart, updateQuantity, getTotalPrice, setCart, cartLoaded, getTotalNoDiscountPrice, getDiscount } = useCart();
    const { locationC, isLocationLoaded } = useLocationContext(); 

    const [totalPrice, setTotalPrice] = useState(0);
    const [totalNoDiscountPrice, setTotalNoDiscountPrice] = useState(0);
    const [discountAmt, setDiscountAmt] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [finalClicked, setFinalClicked] = useState(false);
    
    useEffect(() => {
        setTotalPrice(getTotalPrice());
        setTotalNoDiscountPrice(getTotalNoDiscountPrice());
        setDiscountAmt(getDiscount());
    }, [cart])


    useEffect(() => {
        setTotalPrice(getTotalPrice());
        setTotalNoDiscountPrice(getTotalNoDiscountPrice());
        setDiscountAmt(getDiscount());
    }, [])

    if(!cartLoaded && !isLocationLoaded && !isLoading){
        return <SafeAreaView>
            <ActivityIndicator></ActivityIndicator>
        </SafeAreaView>
    }


    const [user, setUser] = useState({
        name: "Guest",
        email: "your@mail.com",
        phone: "0000000000",
        userId: "abc_userId"
    })

    useEffect(() => {
        const fetchUserFromLocalStorage = async () => {
            try{
                const userDataFromLocalStorage = await AsyncStorage.getItem("userData");
                if(userDataFromLocalStorage){
                    const userData = JSON.parse(userDataFromLocalStorage);
                    setUser({
                        name: userData.username || "Guest",
                        email: userData.email || "your@mail.com",
                        phone: userData.phone || "0000000000",
                        userId: userData.userId || "abc_userId"
                    })
                }
            } catch(e){
                console.log("Error fetching user data from local storage", e);  
            }
        }
        fetchUserFromLocalStorage();
        setIsLoading(false);
    },[])


    const handleProceedOrder = async() => {
        setFinalClicked(true);
        const orderData = {
            uid: user.userId,
            username: user.name,
            phone: user.phone,
            address: locationC,
            accepted: false,
            dispatched: false,
            delivered: false,
            createdAt: serverTimestamp(),
            paymentmethod: 'cod',
            amount: totalPrice + 39,
            cart: cart
        }

        try {
            await addDoc(collection(db, "orders"), orderData);
            setCart([]);
            setIsLoading(true);
            router.replace('/(root)/order-success');
        } catch (error) {
            setFinalClicked(false);
            console.error('Error placing order:', error);
            Alert.alert('Error', 'Failed to place order. Please try again.');
        }
        
    }


    return (
        <SafeAreaView className="h-full w-full bg-white">
            <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full p-3">
                <View className="w-full bg-white mb-4">
                    <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
                        <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                            <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
                        </TouchableOpacity>
                        <Text className="text-[18px] font-rubik-bold text-black justify-center">Payment</Text>
                    </View>
                </View>

                <View className="w-full flex-row justify-between items-center p-3">
                    <Text className="text-primary-300 font-rubik-bold text-[18px]">Total Amount</Text>
                    <Text className="text-primary-300 font-rubik-bold text-[18px]">Rs {totalPrice} + 39</Text>
                </View>

                <View className="w-full p-3 mt-2">
                    <View className="w-full py-[30px] rounded-lg border-2 border-orange-200 bg-orange-100 flex-col justify-center items-center">
                        <Text className="text-orange-400 font-rubik-bold text-[18px]">Total Savings</Text>
                        <Text className="text-orange-500 font-rubik-bold text-[40px]">Rs {discountAmt}</Text>
                    </View>
                </View>


                <View className="w-full flex-col justify-start items-center">
                    <FlatList
                        data={cart}
                        renderItem={({ item }) => (
                            <View className="w-full flex-row justify-between items-start p-3 bg-white mb-4 gap-2">
                                <Image source={{ uri: item.imageUrl }} className="h-16 w-16" resizeMode="contain"></Image>
                                <View className="flex-1 flex-col justify-start items-start ml-3 gap-1">
                                    <Text className="text-lg font-rubik-medium text-black">{item.name}</Text>
                                    <View className="flex-row justify-start items-center gap-4">
                                        <Text className="text-md font-rubik-medium text-danger line-through">Rs {item.price}</Text>
                                        <Text className="text-md font-rubik-medium text-black">Rs {item.finalPrice}</Text>
                                    </View>
                                    
                                    <View className="flex-row justify-start items-center gap-4">
                                        <Text>Quantity</Text>
                                        <View className="flex-row justify-start items-center">
                                            <Text className="mx-3 text-black font-rubik-medium">{item.quantity}</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        )}
                        scrollEnabled
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item) => item.id}
                    />
                </View>

                <View className="w-full p-3 mt-5">
                        <Text className="text-lg font-rubik-medium text-green-500">Delivery Charge : Rs 39</Text>
                </View>


                <View className="w-full p-3 mt-20 mb-40">
                    <View className="w-full flex-col justify-start">
                        <Text className="text-primary-300 font-rubik-medium text-[16px] w-full text-center mb-5">Select Payment Method & Proceed</Text>
                        <TouchableOpacity className="py-5 px-5 bg-gray-100 rounded-lg shadow-black-200 w-full mb-3">
                            <View className="w-full flex-row justify-between items-center">
                                <Text className="font-rubik-medium text-[16px]">Pay Online - unavailable right now</Text>
                                <Image source={icons.shield} className="w-8 h-8"/>
                            </View>
                        </TouchableOpacity>

                        {
                        finalClicked
                        ? <TouchableOpacity className="py-5 px-5 bg-green-100 rounded-lg shadow-black-200 w-full">
                            <View className="w-full flex-row justify-between items-center">
                                <Text className="font-rubik-medium text-[16px]">Processing...</Text>
                                <Image source={icons.wallet} className="w-8 h-8"/>
                            </View>
                        </TouchableOpacity>
                        : <TouchableOpacity className="py-5 px-5 bg-gray-100 rounded-lg shadow-black-200 w-full" onPress={handleProceedOrder}>
                            <View className="w-full flex-row justify-between items-center">
                                <Text className="font-rubik-medium text-[16px]">Cash On Delivery - available</Text>
                                <Image source={icons.wallet} className="w-8 h-8"/>
                            </View>
                        </TouchableOpacity>
                        }

                        
                    </View>
                </View>
            </ScrollView>

        </SafeAreaView>
    );
}


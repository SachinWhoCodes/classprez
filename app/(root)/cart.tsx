import icons from "@/constants/icons";
import { useCart } from "@/context/cartContext";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen() {
    const { cart, updateQuantity, getTotalPrice, setCart, cartLoaded, getTotalNoDiscountPrice, getDiscount } = useCart();
    const [totalPrice, setTotalPrice] = useState(0);
    const [totalNoDiscountPrice, setTotalNoDiscountPrice] = useState(0);
    const [discountAmt, setDiscountAmt] = useState(0);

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



    // console.log(cart);
    // console.log(cartLoaded);

    if(!cartLoaded){
        return <SafeAreaView>
            <ActivityIndicator></ActivityIndicator>
        </SafeAreaView>
    }
    

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="h-full w-full">
            <View className="w-full bg-white mb-4">
                <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
                    <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                        <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
                    </TouchableOpacity>
                    <Text className="text-[18px] font-rubik-bold text-black justify-center">Cart</Text>
                </View>
            </View>

            <View className="w-full flex-col justify-start items-center bg-gray-100 flex-1 pb-20">
                    <FlatList
                        data={cart}
                        renderItem={({ item }) => (
                            <View className="w-full flex-row justify-between items-start p-3 bg-white mb-4 gap-2">
                                <Image source={{ uri: item.imageUrl }} className="h-16 w-16" resizeMode="contain"></Image>
                                <View className="flex-1 flex-col justify-start items-start ml-3 gap-2">
                                    <Text className="text-lg font-rubik-medium text-black">{item.name}</Text>
                                    <View className="flex-row justify-start items-center gap-4">
                                        <Text className="text-md font-rubik-medium text-danger line-through">Rs {item.price}</Text>
                                        <Text className="text-md font-rubik-medium text-black">Rs {item.finalPrice}</Text>
                                    </View>
                                    
                                    <View className="flex-row justify-start items-center gap-4">
                                        <Text>Quantity</Text>
                                        <View className="flex-row justify-start items-center">
                                            <TouchableOpacity className="px-3 py-1 bg-gray-200 rounded-full " onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                                                <Text className="text-black font-rubik-medium">-</Text>
                                            </TouchableOpacity>
                                            <Text className="mx-3 text-black font-rubik-medium">{item.quantity}</Text>
                                            <TouchableOpacity className="px-3 py-1 bg-gray-200 rounded-full"
                                            onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                                                <Text className="text-black font-rubik-medium">+</Text>
                                            </TouchableOpacity>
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

            <View className="absolute bottom-0 w-full p-4 bg-white rounded-t-lg">
                <View className="flex-col justify-start gap-2 mb-5">
                    <View className="flex-row justify-between items-center">
                        <Text className="text-lg font-rubik text-black">Total</Text>
                        <Text className="text-lg font-rubik text-black">
                            Rs {totalNoDiscountPrice.toFixed(2)}
                        </Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-lg font-rubik text-green-700">Discount</Text>
                        <Text className="text-lg font-rubik text-green-700">
                            Rs {discountAmt.toFixed(2)}
                        </Text>
                    </View>
                </View>
                <View className="flex-row justify-between items-center">
                    <Text className="text-lg font-rubik-bold text-black">Total Payable</Text>
                    <Text className="text-lg font-rubik-bold text-black">
                        Rs {totalPrice.toFixed(2)}
                    </Text>
                </View>
                {(!totalPrice)
                ?<TouchableOpacity 
                    className="mt-4 bg-gray-400 py-3 rounded-full shadow-md shadow-zinc-400">
                    <Text className="text-white text-lg font-rubik-bold text-center">Cart is empty</Text>
                </TouchableOpacity>
                :<TouchableOpacity 
                    className="mt-4 bg-orange-400 py-3 rounded-full shadow-md shadow-zinc-400"
                    onPress={() => router.push("/add-location")}>
                    <Text className="text-white text-lg font-rubik-bold text-center">Checkout</Text>
                </TouchableOpacity>}
                
            </View>
            </View>
        </SafeAreaView>
    );
}
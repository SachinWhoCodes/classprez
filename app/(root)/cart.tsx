import icons from "@/constants/icons";
import { useCart } from "@/context/cartContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";


export default function CartScreen() {
    const { cart, updateQuantity, getTotalPrice, setCart } = useCart();
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        setTotalPrice(getTotalPrice());
    }, [cart])

    useEffect(() => {
            const loadCart = async () => {
                try {
                    const storedCart = await AsyncStorage.getItem('cart');
                    if (storedCart) {
                        console.log(JSON.parse(storedCart));

                    } else {
                        console.log("empty cart");
                    }
                } catch (error) {
                    console.error("Failed to load cart from storage", error);
                }
            };
    
            loadCart();
        }, []);

    useEffect(() => {
        setTotalPrice(getTotalPrice());
    }, [])

    return (
        <SafeAreaView>
            <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full pb-[250px]">
                <View className="w-full flex flex-row justify-start items-center p-3 gap-2 mt-2 mb-2">
                    <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                        <Image source={icons.backArrow} className="h-4 w-4" resizeMode="contain"></Image>
                    </TouchableOpacity>
                    <Text className="text-lg font-rubik-bold text-black">Cart</Text>
                </View>

                
            </ScrollView>

            <View className="w-full flex-col justify-start items-center">
                    <FlatList
                        data={cart}
                        renderItem={({ item }) => (
                            <View className="w-full flex-row justify-between items-start p-3">
                                <Image source={{ uri: item.image }} className="h-16 w-16" resizeMode="contain"></Image>
                                <View className="flex-1 flex-col justify-start items-start ml-3 gap-2">
                                    <Text className="text-lg font-rubik-medium text-black">{item.name}</Text>
                                    <Text className="text-md font-rubik-medium text-black">${item.price}</Text>
                                    <View>
                                        <Text>Quantity</Text>
                                        <View className="flex-row justify-start items-center">
                                            <TouchableOpacity className="px-3 py-1 bg-gray-200 rounded-full " onPress={updateQuantity(item.id, item.quantity - 1)}>
                                                <Text className="text-black font-rubik-medium">-</Text>
                                            </TouchableOpacity>
                                            <Text className="mx-3 text-black font-rubik-medium">{item.quantity}</Text>
                                            <TouchableOpacity className="px-3 py-1 bg-gray-200 rounded-full"
                                            onPress={updateQuantity(item.id, item.quantity + 1)}>
                                                <Text className="text-black font-rubik-medium">+</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        )}
                        keyExtractor={(item) => item.id}
                    />
                </View>

            <View className="absolute bottom-0 w-full p-4 bg-white rounded-t-lg">
                <View className="flex-row justify-between items-center">
                    <Text className="text-lg font-rubik-bold text-black">Total</Text>
                    <Text className="text-lg font-rubik-bold text-black">
                        Rs {totalPrice.toFixed(2)}
                    </Text>
                </View>
                <TouchableOpacity 
                    className="mt-4 bg-orange-400 py-3 rounded-full shadow-md shadow-zinc-400"
                    onPress={() => router.push("/checkout")}>
                    <Text className="text-white text-lg font-rubik-bold text-center">Checkout</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
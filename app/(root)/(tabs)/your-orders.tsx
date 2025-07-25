import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
// import "nativewind/tailwind.css";
import icons from "@/constants/icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from "../../../firebaseConfig"; // Adjust path as needed

export default function ListenOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);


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
  },[])

  useEffect(() => {
  console.log("userID:", user?.userId); // Add this
  if (!user?.userId) return;

  const q = query(
    collection(db, "orders"),
    where("uid", "==", user.userId),
    orderBy("createdAt", "desc")
  );

  const unsub = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setOrders(data);
    setLoading(false);
  });

  return () => unsub();
}, [user?.userId]);


  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }


  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 bg-gray-100">
          <View className="w-full bg-white mb-5">
              <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
                  <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                      <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
                  </TouchableOpacity>
                  <Text className="text-[18px] font-rubik-bold text-black justify-center">Your Orders</Text>
              </View>
          </View>

          <View className="w-full flex-row justify-center gap-5">
            <View className="w-[90%] p-2 bg-orange-100">
              <Text className="text-center font-rubik-medium text-orange-600">Contact Delivery: +91 9755300244</Text>
            </View>
          </View>

          <View className="p-3">
              {orders.map((order) => (
              <View
                key={order.id}
                className="flex-col justify-start items-start  p-4 rounded-xl mb-3 bg-white">
                  <View className="w-full flex-row justify-between items-center mb-4">
                    <Text className="text-lg font-rubik-medium">Ph: {order.phone}</Text>
                    <Text className="text-lg font-rubik-medium text-primary-300">Amount: Rs {order.amount - 39} + 39</Text>
                  </View>
                  <View>
                    <Text className="text-lg font-rubik-medium">Payment Method: {order.paymentmethod}</Text>
                    <Text className="text-md font-rubik-medium text-gray-500">Order Id: {order.id}</Text>
                  </View>

                  

                <View className="mt-4">
                  {order.cart && (
                    <View className="mt-2">
                      <Text className="font-bold mb-1">Order Items:</Text>
                      {Object.values(order.cart).map((item, id) => (
                        <View key={id} className="flex-row justify-between w-full mb-1">
                          <Text className="text-base">{item.name}</Text>
                          <View className="flex-row">
                            <Text className="text-base">Qty: {item.quantity}</Text>
                            <Text className="text-base"> X Rs {item.finalPrice}</Text>
                            <Text className="text-base"> = Rs {item.finalPrice * item.quantity}</Text>
                          </View>
                          
                        </View>
                      ))}
                    </View>
                  )}
                </View>


                <View className="w-full mt-5 flex-col">
                  <Text className="text-lg font-rubik-medium">Order Status</Text>
                  <View className="flex-row justify-start items-center">
                    <Text className="text-md font-rubik text-green-600">Ordered</Text>
                    {
                      order.accepted
                      ? <Text className="text-md font-rubik text-green-600"> -- Accepted</Text>
                      : <Text className="text-md font-rubik text-gray-300"> -- Accepted</Text>
                    }
                    {
                      order.dispatched
                      ? <Text className="text-md font-rubik text-green-600"> -- Dispatched</Text>
                      : <Text className="text-md font-rubik text-gray-300"> -- Dispatched</Text>
                    }
                    {
                      order.delivered
                      ? <Text className="text-md font-rubik text-green-600"> -- Delivered</Text>
                      : <Text className="text-md font-rubik text-gray-300"> -- Delivered</Text>
                    }
                  </View>
                </View>

                
                
              </View>
            ))}
          </View>
        

        <View className="h-[150px]"></View>
        
      </ScrollView>
    </SafeAreaView>
  );
}
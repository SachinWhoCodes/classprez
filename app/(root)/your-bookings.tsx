import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
// import "nativewind/tailwind.css";
import icons from "@/constants/icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from "../../firebaseConfig";

export default function YourBookings() {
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
  if (!user?.userId || user.userId === "abc_userId") return;

  const q = query(
    collection(db, "bookings"),
    where("uid", "==", user.userId),
    orderBy("bookedAt", "desc")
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
                  <Text className="text-[18px] font-rubik-bold text-black justify-center">Your Bookings</Text>
              </View>
          </View>
          <View className="p-3">
              {orders.map((order) => (
              <View
                key={order.id}
                className="flex-col justify-start items-start  p-4 rounded-xl mb-3 bg-green-200 border-2 border-dotted border-green-500">
                  <View className="mb-8 w-full flex-row justify-center">
                    <Text className="font-rubik-medium text-[16px]">{order.room}</Text>
                  </View>
                  <View className="w-full flex-row justify-between items-center mb-4">
                    <Text className="text-lg font-rubik-medium">Ph: {order.phone}</Text>
                    <Text className="text-lg font-rubik-medium text-green-600">Amount: Rs {order.amount}</Text>
                  </View>
                  <View>
                    <Text className="text-lg font-rubik-medium">Payment Method: {order.paymentmethod}</Text>
                    <Text className="text-md font-rubik-medium text-gray-500">Room Id: {order.roomId}</Text>
                    <Text className="text-md font-rubik-medium text-gray-500">Booking Id: {order.id}</Text>
                  </View>
                  <View className="mt-6 flex-col gap-1">
                    <Text className="font-rubik-medium">
                      Booked At: {order.bookedAt ? order.bookedAt.toDate().toLocaleString() : "Pending..."}
                    </Text>
                    <Text className="font-rubik-medium">
                      Reserved Till: {order.bookedAt
                      ? (() => {
                          const date = order.bookedAt.toDate();
                          const nextDay = new Date(date);
                          nextDay.setDate(date.getDate() + 1);
                          return nextDay.toLocaleDateString();
                        })()
                      : "Pending..."}, 12:00 PM
                  </Text>
                  </View>

                  
                
                
              </View>
            ))}
          </View>
        

        <View className="h-[150px]"></View>
        
      </ScrollView>
    </SafeAreaView>
  );
}
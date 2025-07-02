import { collection, doc, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
// import "nativewind/tailwind.css";
import icons from "@/constants/icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { db } from "../../firebaseConfig"; // Adjust path as needed

export default function ListenOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
  const unsub = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setOrders(data);
    setLoading(false);
  });
  return () => unsub();
}, []);



  const toggleAccepted = async (orderId, currentStatus) => {
    const roomRef = doc(db, "orders", orderId);
    await updateDoc(roomRef, {
      accepted: !currentStatus,
    });
  };

  const toggleDispatch = async (orderId, currentStatus) => {
    const roomRef = doc(db, "orders", orderId);
    await updateDoc(roomRef, {
      dispatched: !currentStatus,
    });
  };

  const toggleDelivered = async (orderId, currentStatus) => {
    const roomRef = doc(db, "orders", orderId);
    await updateDoc(roomRef, {
      delivered: !currentStatus,
    });
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView className="p-4 bg-white">
        <View className="w-full bg-white mb-4">
            <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
                <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                    <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
                </TouchableOpacity>
                <Text className="text-[18px] font-rubik-bold text-black justify-center">Manage Rooms</Text>
            </View>
        </View>
      {orders.map((order) => (
        <View
          key={order.id}
          className="flex-row justify-between items-center bg-gray-100 p-4 rounded-xl mb-3"
        >
          <View>
            <Text className="text-lg font-bold">{order.username}</Text>
            <Text className="text-lg font-bold">{order.phone}</Text>
            <Text className="text-xs font-bold">{order.uid}</Text>
            <Text className="text-sm text-gray-600">
              {order.address}
            </Text>
          </View>
          <View className="flex-col justify-center items-center gap-2">
            <Switch
              value={order.accepted}
              onValueChange={() => toggleAccepted(order.id, order.accepted)}
            />
            <Switch
              value={order.dispatched}
              onValueChange={() => toggleDispatch(order.id, order.dispatched)}
            />
            <Switch
              value={order.delivered}
              onValueChange={() => toggleDelivered(order.id, order.delivered)}
            />
          </View>
          
        </View>
      ))}


      <View className="w-full mt-4 p-4">
        <TouchableOpacity className="w-full p-4 rounded-md bg-orange-500 flex-row justify-center items-center" onPress={() => router.push('/(root)/(tabs)/rooms')}>
            <Text className="text-white font-rubik-bold">View Rooms in app</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
import { collection, doc, limit, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
// import "nativewind/tailwind.css";
import icons from "@/constants/icons";
import * as Clipboard from 'expo-clipboard';
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { db } from "../../firebaseConfig"; // Adjust path as needed

export default function ListenOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"), limit(20));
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
    <SafeAreaView>
    <ScrollView className="">
        <View className="w-full bg-white mb-4">
            <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
                <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                    <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
                </TouchableOpacity>
                <Text className="text-[18px] font-rubik-bold text-black justify-center">Listen Live Orders</Text>
            </View>
        </View>

        {orders.map((order) => (
          <View
            key={order.id}
            className="flex-col justify-start items-start  p-4 rounded-xl mb-8 bg-white">
              <View className="w-full flex-row justify-between items-center mb-4">
                <Text className="text-lg font-rubik-medium">By: {order.username}</Text>
                <Text className="text-lg font-rubik-medium text-primary-300">Amount: Rs {order.amount}</Text>
              </View>
              <View>
                <Text className="text-lg font-rubik-medium">Ph: {order.phone}</Text>
                <Text className="text-lg font-rubik-medium">Payment Method: {order.paymentmethod}</Text>
                <Text className="text-md font-rubik-medium text-gray-500">Order Id: {order.id}</Text>

                <Text className="text-md font-rubik-medium text-danger">
                  Address: {order.address?.firstLine}, {order.address?.secondLine}, {order.address?.cityState}
                </Text>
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
                <Text className="text-md font-rubik text-primary-300">Ordered</Text>
                {
                  order.accepted
                  ? <Text className="text-md font-rubik text-primary-300"> -- Accepted</Text>
                  : <Text className="text-md font-rubik text-gray-300"> -- Accepted</Text>
                }
                {
                  order.dispatched
                  ? <Text className="text-md font-rubik text-primary-300"> -- Dispatched</Text>
                  : <Text className="text-md font-rubik text-gray-300"> -- Dispatched</Text>
                }
                {
                  order.delivered
                  ? <Text className="text-md font-rubik text-primary-300"> -- Delivered</Text>
                  : <Text className="text-md font-rubik text-gray-300"> -- Delivered</Text>
                }
              </View>
            </View>

            <View className="flex-row justify-between items-center w-full">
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

          <View className="w-full p-3">
            <TouchableOpacity
              className="w-full p-4 rounded-md bg-blue-500 flex-row justify-center items-center mt-4"
              onPress={() => {
              // Format order items as a string
const orderDetails = `
Order ID: ${order.id}
Phone: ${order.phone}
Order By: ${order.username}
Amount: Rs ${order.amount}
Payment Method: ${order.paymentmethod}
Address: ${order.address?.firstLine || ''}, ${order.address?.secondLine || ''}, ${order.address?.cityState || ''}
----------------------

Location: https://www.google.com/maps/place/${order.address?.latitude},${order.address?.longitude}`;

                Clipboard.setStringAsync(orderDetails);
                Alert.alert('Order details copied to clipboard!');
              }}
            >
              <Text className="text-white font-rubik-bold">Copy All Order Details</Text>
            </TouchableOpacity>
          </View>
            
          </View>
        ))}
      


    
    </ScrollView>
    </SafeAreaView>
  );
}
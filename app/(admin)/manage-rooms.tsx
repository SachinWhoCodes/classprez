import { collection, doc, onSnapshot, updateDoc } from "firebase/firestore";
// import "nativewind/tailwind.css";
import icons from "@/constants/icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { db } from "../../firebaseConfig"; // Adjust path as needed

export default function ManageRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "hotelRooms"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRooms(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const toggleAvailability = async (roomId, currentStatus) => {
    const roomRef = doc(db, "hotelRooms", roomId);
    await updateDoc(roomRef, {
      availability: !currentStatus,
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
      {rooms.map((room) => (
        <View
          key={room.id}
          className="flex-row justify-between items-center bg-gray-100 p-4 rounded-xl mb-3"
        >
          <View>
            <Text className="text-lg font-bold">{room.name}</Text>
            <Text className="text-sm text-gray-600">
              {room.availability ? "Available" : "Not Available"}
            </Text>
          </View>
          <Switch
            value={room.availability}
            onValueChange={() => toggleAvailability(room.id, room.availability)}
          />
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
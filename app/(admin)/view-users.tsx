import { collection, onSnapshot } from "firebase/firestore";
// import "nativewind/tailwind.css";
import icons from "@/constants/icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { db } from "../../firebaseConfig"; // Adjust path as needed

export default function ViewUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUsers(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);



  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView>
    <ScrollView className="p-4 bg-white">
        <View className="w-full bg-white mb-4">
            <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
                <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                    <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
                </TouchableOpacity>
                <Text className="text-[18px] font-rubik-bold text-black justify-center">View Users</Text>
            </View>
        </View>

    </ScrollView>
    {users.map((user) => (
        <View
          key={user.uid}
          className="flex-row justify-between items-center bg-gray-100 p-4 rounded-xl mb-3"
        >
          <View>
            <Text className="text-lg font-bold">{user.username}</Text>
            <Text className="text-sm text-gray-600">
              {user.email} | {user.phone}
            </Text>
          </View>
        </View>
      ))}
      </SafeAreaView>
  );
}
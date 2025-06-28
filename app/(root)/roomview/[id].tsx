import { db } from "@/firebaseConfig";
import { useLocalSearchParams } from "expo-router";
import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Text, View } from "react-native";

export default function RoomView() {
  const params = useLocalSearchParams<{ id: string }>();
  const [room, setRoom] = useState(null);

  console.log("Room ID:", params.id);
  useEffect(() => {
    const roomId = params.id;
    if (roomId) {
      const roomRef = collection(db, "hotelRooms");
      onSnapshot(roomRef, (snapshot) => {
        const roomData = snapshot.docs.find(doc => doc.id == roomId);
        if (roomData) {
          setRoom({ id: roomData.id, ...roomData.data() });
        }
      });
    }
  }, [params.id]);

  if (!room) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  return (
    <View className="flex-1 bg-white">
      <Text className="text-xl font-bold">{room.name}</Text>
      <Image source={{ uri: room.imageUrl }} className="w-full h-40" />
      <Text className="text-base">{room.description}</Text>
      <Text className="text-lg">Price: Rs {room.price}</Text>
    </View>
  );
}
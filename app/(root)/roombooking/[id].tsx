import icons from "@/constants/icons";
import { db } from "@/firebaseConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { router, useLocalSearchParams } from "expo-router";
import { addDoc, collection, doc, onSnapshot, serverTimestamp, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RoomViewTicket() {

    const today = new Date();
    const [isLoading, setIsLoading] = useState(true);
    const [finalClicked, setFinalClicked] = useState(false);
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

    

    const now = new Date();
    const formatted = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const params = useLocalSearchParams<{ id: string }>();
    const formattedtomorrow = `${tomorrow.getDate()}-${tomorrow.getMonth() + 1}-${tomorrow.getFullYear()}`;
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

  const windowHeight = Dimensions.get("window").height;


  const handleBooking = async() => {
      setFinalClicked(true);
      const bookingData = {
          uid: user.userId,
          username: user.name,
          phone: user.phone,
          bookedAt: serverTimestamp(),
          paymentmethod: 'cod',
          amount: room.finalPrice,
          room: room.name,
          roomId: room.id
      }

      try {
          await addDoc(collection(db, "bookings"), bookingData);
          setIsLoading(true);
          toggleAvailability(room.id, room.availability);
          router.replace('/(root)/your-bookings');
      } catch (error) {
          setFinalClicked(false);
          console.error('Error booking:', error);
          Alert.alert('Error', 'Failed to Book room. Please try again.');
      }
    }


    const toggleAvailability = async (roomId, currentStatus) => {
      const roomRef = doc(db, "hotelRooms", roomId);
      await updateDoc(roomRef, {
        availability: !currentStatus,
      });
    };



  return (

    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full pb-[100px]">
        <View className="w-full flex-col justify-start">
            <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
                <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                    <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
                </TouchableOpacity>
                <Text className="text-[18px] font-rubik-bold text-black justify-center">Confirm Booking</Text>
            </View>

            <View className="w-full flex-col justify-start p-4 border-primary-300 mt-5">
                <Text className="font-rubik-bold text-[16px] text-primary-300 text-center">Booking Overview</Text>
                <View className="flex-col justify-start gap-2 mt-4">
                    <View className="flex-row justify-between items-center">
                        <Text className="text-lg font-rubik-medium text-black">Room</Text>
                        <Text className="text-lg font-rubik text-black-700">
                            {room.name} 
                        </Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-lg font-rubik-medium text-black">Charge/Night</Text>
                        <Text className="text-lg font-rubik text-black-700">
                            Rs {room.price} 
                        </Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-lg font-rubik-medium text-black">Discount</Text>
                        <Text className="text-lg font-rubik text-black-700">
                            Rs {room.discount} 
                        </Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-lg font-rubik-medium text-black">Total Payable</Text>
                        <Text className="text-lg font-rubik-bold text-black-700">
                            Rs {room.finalPrice} 
                        </Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-lg font-rubik-medium text-black">Booking Date/Time</Text>
                        <Text className="text-lg font-rubik text-black-700">
                            {formatted}
                        </Text>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-lg font-rubik-medium text-black">Reserving Till</Text>
                        <Text className="text-lg font-rubik text-black-700">
                            {formattedtomorrow} @12 PM
                        </Text>
                    </View>
                </View>
            </View>
        </View>
      </ScrollView>

      <View className="absolute bg-white bottom-0 w-full rounded-t-2xl border-t border-r border-l border-primary-200 p-7">
        <View className="flex flex-row items-center justify-between gap-10">
          <View className="flex flex-col items-start">
            <Text className="text-black-200 text-xs font-rubik-medium">
              Final Price
            </Text>
            <Text
              numberOfLines={1}
              className="text-primary-300 text-start text-2xl font-rubik-bold"
            >
             Rs {room.finalPrice}
            </Text>
          </View>
          {
            finalClicked
            ?<TouchableOpacity className="flex-1 flex flex-row items-center justify-center bg-green-300 py-3 rounded-full shadow-md shadow-zinc-400" >
              <Text className="text-white text-lg text-center font-rubik-bold">
                Processing...
              </Text>
            </TouchableOpacity>
            :<TouchableOpacity className="flex-1 flex flex-row items-center justify-center bg-primary-300 py-3 rounded-full shadow-md shadow-zinc-400" onPress={handleBooking}>
              <Text className="text-white text-lg text-center font-rubik-bold">
                Confirm Booking
              </Text>
            </TouchableOpacity>
          }
          
        </View>
      </View>
    </SafeAreaView>

    // <View className="flex-1 bg-white">
    //   <Text className="text-xl font-bold">{room.name}</Text>
    //   <Image source={{ uri: room.imageUrl }} className="w-full h-40" />
    //   <Text className="text-base">{room.description}</Text>
    //   <Text className="text-lg">Price: Rs {room.price}</Text>
    // </View>
  );
}
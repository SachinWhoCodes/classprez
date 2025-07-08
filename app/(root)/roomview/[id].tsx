import icons from "@/constants/icons";
import images from "@/constants/images";
import { db } from "@/firebaseConfig";
import { router, useLocalSearchParams } from "expo-router";
import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, Image, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
export default function RoomView() {
  const params = useLocalSearchParams<{ id: string }>();
  const [room, setRoom] = useState(null);

  const handleBookingPress = () => {
    router.push(`/roombooking/${room.id}`);
  }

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

  return (

    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full pb-[100px]">

        <View className="relative w-full" style={{ height: windowHeight / 2 }}>
          <Image
            source={{ uri: room.imageUrl }}
            className="size-full"
            resizeMode="cover"
          />
          <Image
            source={images.whiteGradient}
            className="absolute top-0 w-full z-40"
          />

          <View
            className="z-50 absolute inset-x-7"
            style={{
              top: Platform.OS === "ios" ? 70 : 20,
            }}
          >
            <View className="flex flex-row items-center w-full justify-between">
              <TouchableOpacity
                onPress={() => router.back()}
                className="flex flex-row bg-primary-200 rounded-full size-11 items-center justify-center"
              >
                <Image source={icons.backArrow} className="size-5" />
              </TouchableOpacity>

              <View className="flex flex-row items-center gap-3">
                <Image
                  source={icons.heart}
                  className="size-7"
                  tintColor={"#191D31"}
                />
                <Image source={icons.send} className="size-7" />
              </View>
            </View>
          </View>
        </View>




        <View className="px-5 mt-7 flex gap-2 w-full pb-[200px]">
          <Text className="text-2xl font-rubik-extrabold">
            {room.name}
          </Text>
          <Text className="font-rubik text-sm text-emerald-700 mb-2">{room.availability ? "Available" : "Not Available"}</Text>

          <View className="flex flex-row items-center gap-3">
            <View className="flex flex-row items-center px-4 py-2 bg-orange-100 rounded-full">
              <Text className="text-[13px] font-rubik-bold text-primary-300">
                Charge per night Rs {room.price}
              </Text>
            </View>

            <View className="flex flex-row items-center gap-2">
              <Image source={icons.wallet} className="size-5" />
              <Text className="text-danger text-sm mt-1 font-rubik-medium">
                Discount Rs -{room.discount}
              </Text>
            </View>
          </View>

          <View className="flex flex-row items-center mt-5 flex-wrap">
            <View className="flex flex-row items-center justify-center bg-primary-100 rounded-full size-10">
              <Image source={icons.bed} className="size-4" />
            </View>
            <Text className="text-black-300 text-sm font-rubik-medium ml-2">
              1 Bed
            </Text>
            <View className="flex flex-row items-center justify-center bg-primary-100 rounded-full size-10 ml-7">
              <Image source={icons.bath} className="size-4" />
            </View>
            <Text className="text-black-300 text-sm font-rubik-medium ml-2">
              Let-Bath Attach
            </Text>
            <View className="flex flex-row items-center justify-center bg-primary-100 rounded-full size-10 ml-7">
              <Image source={icons.area} className="size-4" />
            </View>
            <Text className="text-black-300 text-sm font-rubik-medium ml-2">
              AC
            </Text>
          </View>

  

          <View className="mt-7">
            <Text className="text-black-300 text-xl font-rubik-bold">
              Description
            </Text>
            <Text className="text-black-200 text-base font-rubik mt-2">
              {room.description}
            </Text>
          </View>


          <View className="mt-7">
            <Text className="text-black-300 text-xl font-rubik-bold">
              Location
            </Text>
            <View className="flex flex-row items-center justify-start mt-4 gap-2">
              <Image source={icons.location} className="w-7 h-7" />
              <Text className="text-black-200 text-sm font-rubik-medium">
                Hotel Kankane - 123 Main Street, City, Country
              </Text>
            </View>

            <Image
              source={images.map}
              className="h-52 w-full mt-5 rounded-xl"
            />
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
            room.availability
            ?<TouchableOpacity className="flex-1 flex flex-row items-center justify-center bg-primary-300 py-3 rounded-full shadow-md shadow-zinc-400" onPress={handleBookingPress}>
              <Text className="text-white text-lg text-center font-rubik-bold">
                Book Now
              </Text>
            </TouchableOpacity>
            :<TouchableOpacity className="flex-1 flex flex-row items-center justify-center bg-gray-300 py-3 rounded-full shadow-md shadow-zinc-400">
              <Text className="text-white text-lg text-center font-rubik-bold">
                Already Booked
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
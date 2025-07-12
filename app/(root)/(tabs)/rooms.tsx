import { Card, FeaturedCard, LargeCard } from "@/components/card";
import Filters from "@/components/filter";
import icons from "@/constants/icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { collection, onSnapshot } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from "../../../firebaseConfig";


const Rooms = () => {

  const params = useLocalSearchParams<{ query?: string; filter?: string }>();

  const handleCardPress = (roomId) => {
    router.push(`/roomview/${roomId}`);
  }

  const [viewMoreClicked, setViewMoreClicked] = useState(true);

  useEffect(() => {
    console.log("Search Query:", params.query);
    console.log("Filter:", params.filter);
  }, [params.filter, params.query]);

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

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "hotelRooms"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRooms(data);
      setLoading(false);
    });

    return () => unsubscribe(); 
  }, []);

  const renderItem = ({ item }) => (
    <View className="bg-white rounded-xl p-4 mb-4 shadow">
      <Image
        source={{ uri: item.imageUrl }}
        className="h-40 w-full rounded-lg bg-gray-200 mb-3"
        resizeMode="cover"
      />
      <Text className="text-lg font-bold mb-1">{item.name}</Text>
      <Text className="text-gray-600 mb-1">{item.description}</Text>
      <Text className="text-gray-800">Price: ₹{item.price}</Text>
      <Text className="text-green-600 font-semibold">Final Price: ₹{item["final-price"]}</Text>
      <Text className="text-sm mt-1">AC: {item.ac ? "Yes" : "No"}</Text>
      <Text className="text-sm">Available: {item.availability ? "Yes" : "No"}</Text>
    </View>
  );

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#0000ff" />
        <Text className="mt-2 text-gray-700">Loading rooms...</Text>
      </View>
    );
  }

  return (

    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full">
        <View className="w-full flex-col justify-start items-start p-4 mb-40">
          <View className="flex  flex-row items-center justify-between mt-5 w-full mb-3">
              <View className="flex flex-row items-center">
                <Image
                  source={icons.shield}
                  className="size-10 rounded-full mr-1"
                />

                <View className="flex flex-col items-start ml-2 justify-center">
                  <Text className="text-xs font-rubik text-black-100">
                    Hello!
                  </Text>
                  <Text className="text-base font-rubik-medium text-black-300">
                    {user.name}
                  </Text>
                </View>
              </View>
                <TouchableOpacity 
                  className="flex flex-row items-center justify-center"
                  onPress={() => router.push('/(root)/your-bookings')}>
                    <View className="flex-row justify-start items-center gap-2">
                      <Image source={icons.star} className="size-6" />
                      <Text className="text-primary-300 text-lg font-rubik-medium">Your Bookings</Text>
                    </View>
                </TouchableOpacity>
          </View>

          {/* <Search/> */}



          <View className="w-full flex-col justify-start items-start  mt-10 mb-10">
            <View className="flex flex-row items-center justify-between w-full">
                <Text className="text-xl font-rubik-bold text-black-300">
                  Best Premium Rooms
                </Text>
                <TouchableOpacity>
                  <Text className="text-base font-rubik-bold text-primary-300">
                    {/* See all */}
                  </Text>
                </TouchableOpacity>
            </View>


            <FlatList
              data={rooms.filter(room => !room.featured)}
              renderItem={({ item }) => (
                <FeaturedCard
                  item={item}
                  onPress={() => handleCardPress(item.id)}
                />
              )}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="flex gap-5 mt-5"
            />
          </View>


          <Filters />

          <View className="w-full flex-col justify-start items-start mt-5">
            <View className="flex flex-row items-center justify-between w-full">
              <Text className="text-xl font-rubik-bold text-black-300">
                More Rooms
              </Text>
              <TouchableOpacity onPress={() => setViewMoreClicked(!viewMoreClicked)}>
                <Text className="text-base font-rubik-bold text-primary-300">
                  {viewMoreClicked? "See less": "See all"}
                </Text>
              </TouchableOpacity>
            </View>
            {viewMoreClicked
            ?<FlatList
              data={(params.filter == 'All' || params.filter == '' || !params.filter)
                ?rooms.filter(room => !room.featured)
                :rooms.filter(room => room.category == params.filter)}
              renderItem={({ item }) => (
                <LargeCard
                  item={item}
                  onPress={() => handleCardPress(item.id)}
                />
              )}
              keyExtractor={(item) => item.id}
              contentContainerClassName="flex gap-5 w-full"
              className="w-full"
            />
            :<FlatList
              data={(params.filter == 'All' || params.filter == '' || !params.filter)
                ?rooms.filter(room => !room.featured)
                :rooms.filter(room => room.category == params.filter)}
              renderItem={({ item }) => (
                <Card
                  item={item}
                  onPress={() => handleCardPress(item.id)}
                />
              )}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="flex gap-5"
            />
            }
            
            {((rooms.filter(room => room.category == params.filter).length != 0 && (params.filter != '')) || params.filter == 'All')? null : 
            <View className="p-5 flex-row justify-center items-center h-[150px] w-full">
              <Text className="font-rubik text-danger text-center w-full">No result found</Text>
            </View>
            }
          </View>



        </View>
      </ScrollView>
    </SafeAreaView>
    
    // <FlatList
    //   data={rooms}
    //   keyExtractor={(item) => item.id}
    //   renderItem={renderItem}
    //   contentContainerStyle={{ padding: 16 }}
    // />
  );
};

export default Rooms;

import { Card, FeaturedCard, SearchedCard } from "@/components/card";
import FoodFilters from "@/components/foodFilter";
import Search from "@/components/search";
import BannerSlider from "@/components/slideshow";
import icons from "@/constants/icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { collection, onSnapshot } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from "../../../firebaseConfig";

const Food = () => {
  const params = useLocalSearchParams<{ query?: string; filter?: string }>();

  const handleCardPress = (foodId) => {
    router.push(`/foodview/${foodId}`);
  };

  useEffect(() => {
    console.log("Search Query:", params.query);
    console.log("Filter:", params.filter);
    setSearchedFoods(foods.filter(food => 
      food.name && params.query && food.name.toLowerCase().includes(params.query.toLowerCase())
    ))
  }, [params.filter, params.query]);

  const [user, setUser] = useState({
    name: "Guest",
    email: "your@mail.com",
    phone: "0000000000",
    userId: "abc_userId",
  });

  useEffect(() => {
    const fetchUserFromLocalStorage = async () => {
      try {
        const userDataFromLocalStorage = await AsyncStorage.getItem("userData");
        if (userDataFromLocalStorage) {
          const userData = JSON.parse(userDataFromLocalStorage);
          setUser({
            name: userData.username || "Guest",
            email: userData.email || "your@mail.com",
            phone: userData.phone || "0000000000",
            userId: userData.userId || "abc_userId",
          });
        }
      } catch (e) {
        console.log("Error fetching user data from local storage", e);
      }
    };
    fetchUserFromLocalStorage();
  }, []);

  const [foods, setFoods] = useState([]);
  const [featuredFoods, setFeaturedFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchedFoods, setSearchedFoods] = useState(foods);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "featuredMenu"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setFeaturedFoods(data);
    });

    return () => unsubscribe(); 
  }, []);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "foodMenu"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFoods(data);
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
      <Text className="text-green-600 font-semibold">Final Price: ₹{item["finalPrice"]}</Text>
      <Text className="text-sm mt-1">AC: {item.ac ? "Yes" : "No"}</Text>
      <Text className="text-sm">Available: {item.available ? "Yes" : "No"}</Text>
    </View>
  );

  // Function to group data by category
  const groupByCategory = (data) => {
    const groupedData = {};
    data.forEach((item) => {
      if (!groupedData[item.category]) {
        groupedData[item.category] = [];
      }
      groupedData[item.category].push(item);
    });
    return Object.keys(groupedData).map((category) => ({
      title: category,
      data: groupedData[category],
    }));
  };

  const sections = groupByCategory(foods);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#0000ff" />
        <Text className="mt-2 text-gray-700">Loading foods...</Text>
      </View>
    );
  }

  

  return (
    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: "flex-start", alignItems: "center" }} className="w-full h-full">
        <View className="w-full flex-col justify-start items-start p-4 mb-40">
          <View className="flex flex-row items-center justify-between mt-5 w-full mb-3">
            <View className="flex flex-row items-center">
              <Image source={icons.shield} className="size-10 rounded-full mr-1" />
              <View className="flex flex-col items-start ml-2 justify-center">
                <Text className="text-xs font-rubik text-black-100">Hello!</Text>
                <Text className="text-base font-rubik-medium text-black-300">
                  {user.name}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              className="flex flex-row items-center justify-center"
              onPress={() => router.push("/cart")}
            >
              <View className="flex-row justify-start items-center gap-2">
                <Image source={icons.star} className="size-6" />
                <Text className="text-primary-300 text-lg font-rubik-medium">View Cart</Text>
              </View>
            </TouchableOpacity>
          </View>

          <Search />

          <View className="w-full bg-blue">
            <FlatList
              data={searchedFoods}
              renderItem={({ item }) => (
                <SearchedCard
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

          <View className="w-full flex-col justify-start items-start mt-10 mb-10">
            <View className="flex flex-row items-center justify-between w-full">
              <Text className="text-xl font-rubik-bold text-black-300">
                Kankane Special Thali
              </Text>
              <TouchableOpacity>
                <Text className="text-base font-rubik-bold text-primary-300">
                  {/* See all */}
                </Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={featuredFoods}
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

          <BannerSlider/>

          <FoodFilters/>

          <View className="w-full flex-col justify-start items-start mt-10">
            <View className="flex flex-row items-center justify-between w-full mb-5">
              <Text className="text-xl font-rubik-bold text-black-300">
                Explore Menu
              </Text>
              <TouchableOpacity>
                <Text className="text-base font-rubik-bold text-primary-300">
                  {/* See all */}
                </Text>
              </TouchableOpacity>
            </View>

            {/* <ScrollView> */}
              {sections.filter(section => section.title == params.filter || params.filter == 'All' || params.filter == '' || !params.filter).map((section, index) => (
                <View key={index} className="mb-6 w-full">
                  <Text className="text-lg font-rubik-bold text-orange-500 mt-4 mb-2">
                    {section.title}...
                  </Text>
                  <View className="p-[1px] rounded-md bg-orange-200 w-full"></View>
                  <FlatList
                    data={section.data}
                    renderItem={({ item }) => (
                      <Card item={item} onPress={() => handleCardPress(item.id)} />
                    )}
                    keyExtractor={(item) => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerClassName="flex gap-5"
                    initialNumToRender={5} // Render 5 items initially per section
                    maxToRenderPerBatch={5} // Render 5 items per batch per section
                  />
                </View>
              ))}
            {/* </ScrollView> */}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Food;
import icons from "@/constants/icons";
import images from "@/constants/images";
import { useCart } from "@/context/cartContext";
import { db } from "@/firebaseConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, Image, Platform, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";



export default function FoodView() {
  const params = useLocalSearchParams<{ id: string }>();
  const [food, setFood] = useState(null);
  const { addToCart, cart } = useCart();
  const [ cartHasThisFood, setCartHasThisFood ] = useState(false);

//   if (!params.id || !food) {
//   return <Text>Loading...</Text>;
// }

// useEffect(() => {
//   if (!params.id) return;
//   // fetch food logic here
// }, [params.id]);

  useEffect(() => {
    const foodInCart = cart.find(item => item.id === food.id);
    setCartHasThisFood(!!foodInCart);
  },[cart]);


  useEffect(() => {
            const loadCart = async () => {
                try {
                    const storedCart = await AsyncStorage.getItem('cart');
                    if (storedCart) {
                      console.log('hi');
                        console.log(JSON.parse(storedCart));

                    } else {
                        console.log("empty cart");
                    }
                } catch (error) {
                    console.error("Failed to load cart from storage", error);
                }
            };
    
            loadCart();
        }, []);

  const handleAddedToCart = () => {
    if (food) {
      console.log("Food already in cart:", cart);
      Alert.alert("Already in cart", `${food.name} is already in your cart.`);
    } else {
      console.log("No food item to add to cart");
    }
  }

  const handleAddToCart = async () => {
    if (food) {
      await addToCart(food);
      console.log("Food added to cart:", cart);
      Alert.alert("Added to cart", `${food.name} has been added to your cart.`);
    } else {
      console.log("No food item to add to cart");
    }
  }

  console.log("Food ID:", params.id);
  useEffect(() => {
    const foodId = params.id;
    if (foodId) {
      const foodRef = collection(db, "foodMenu");
      onSnapshot(foodRef, (snapshot) => {
        const foodData = snapshot.docs.find(doc => doc.id == foodId);
        if (foodData) {
          setFood({ id: foodData.id, ...foodData.data() });
        }
      });
    }
  }, [params.id]);

  if (!food) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  const windowHeight = Dimensions.get("window").height;

  return (

    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full pb-[100px]">

        <View className="relative w-full" style={{ height: windowHeight / 2 }}>
          <Image
            source={{ uri: food.imageUrl }}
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
            {food.name}
          </Text>
          <Text className="font-rubik text-sm text-emerald-700">{food.availablity ? "Available" : "Not Available"}</Text>

          <View className="flex flex-row items-center gap-3">
            <View className="flex flex-row items-center px-4 py-2 bg-primary-100 rounded-full">
              <Text className="text-[13px] font-rubik-bold text-primary-300">
                Charge per night Rs {food.price}
              </Text>
            </View>

            <View className="flex flex-row items-center gap-2">
              <Image source={icons.wallet} className="size-5" />
              <Text className="text-danger text-sm mt-1 font-rubik-medium">
                Discount Rs -{food.discount}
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
              {food.description}
            </Text>
          </View>


          <View className="mt-7">
            <Text className="text-black-300 text-xl font-rubik-bold">
              Special Offer
            </Text>
            <View className="flex flex-row items-center justify-start mt-4 gap-2">
              <Image source={icons.location} className="w-7 h-7" />
              <Text className="text-black-200 text-sm font-rubik-medium">
                10% off on order above Rs 300
              </Text>
            </View>

            <Image
              source={images.map}
              className="h-52 w-full mt-5 rounded-xl"
            />
          </View>

          
        </View>


      </ScrollView>

      <View className="absolute flex-col bg-white bottom-0 w-full rounded-t-2xl border-t border-r border-l border-primary-200 p-7 pt-4">
        <View className="flex-row justify-between items-center mb-6">
            <Text className="text-black-300 text-[12px] font-rubik-bold text-wrap">Quantity can be adjusted in the cart</Text>
            <TouchableOpacity 
            className="flex flex-row items-center justify-center"
            onPress={() => router.push("/cart")}>
                <Text className="text-primary-300 text-lg font-rubik-medium">View Cart</Text>
            </TouchableOpacity>
        </View>
        <View className="flex flex-row items-center justify-between gap-10">
          <View className="flex flex-col items-start">
            <Text className="text-black-200 text-xs font-rubik-medium">
              Final Price
            </Text>
            <Text
              numberOfLines={1}
              className="text-primary-300 text-start text-2xl font-rubik-bold"
            >
              {food.finalPrice}
            </Text>
          </View>

            {cartHasThisFood 
            ? <TouchableOpacity 
                className="flex-1 flex flex-row items-center justify-center bg-primary-300 py-3 rounded-full shadow-md shadow-zinc-400"
                onPress={handleAddedToCart}>
                    <Text className="text-slate-500 text-lg text-center font-rubik-bold">
                    Added To Cart
                    </Text>
                </TouchableOpacity>
            : <TouchableOpacity 
                className="flex-1 flex flex-row items-center justify-center bg-primary-300 py-3 rounded-full shadow-md shadow-zinc-400"
                onPress={handleAddToCart}>
                    <Text className="text-white text-lg text-center font-rubik-bold">
                    Add To Cart
                    </Text>
            </TouchableOpacity> }
          
        </View>
      </View>
    </SafeAreaView>

    // <View className="flex-1 bg-white">
    //   <Text className="text-xl font-bold">{food.name}</Text>
    //   <Image source={{ uri: food.imageUrl }} className="w-full h-40" />
    //   <Text className="text-base">{food.description}</Text>
    //   <Text className="text-lg">Price: Rs {food.price}</Text>
    // </View>
  );
}
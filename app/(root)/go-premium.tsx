import icons from '@/constants/icons';
import images from '@/constants/images';
import { useAuth } from '@/context/authContext';
import { db } from '@/firebaseConfig';
import dayjs from 'dayjs';
import { router } from 'expo-router';
import { arrayUnion, collection, doc, getDoc, getDocs, increment, updateDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Image, Linking, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UpgradeScreen({ navigation }) {
  const [key, setKey] = useState('');
  const { user } = useAuth();
    const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "plans"));
        const fetchedPlans = [];
        querySnapshot.forEach((doc) => {
          fetchedPlans.push({ id: doc.id, ...doc.data() });
        });
        setPlans(fetchedPlans);
      } catch (error) {
        console.error("Error fetching plans: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  const activateKey = async () => {

    if(key === ''){
      Alert.alert("Please!", "Enter the key");
      return;
    }

    try {
      const uid = user.userId;
      if (!uid) Alert.alert("Not logged in");

      const keyRef = doc(db, "licenseKeys", key.trim().toUpperCase());
      const keySnap = await getDoc(keyRef);

      if (!keySnap.exists()) {
        Alert.alert("Invalid license key", "Enter correct licence key buddy! and use capital letters only.");
        return;
      }

      

      const keyData = keySnap.data();

      console.log(keyData);

      // Check if already assigned to this user
      if (keyData.assignedTo?.includes(uid)) {
        Alert.alert("You have already activated this key");
        return;
      }

      // Check max uses limit
      if (keyData.currentUses >= keyData.maxUses) {
        Alert.alert("This license key has reached its maximum allowed uses");
        return;
      }

      // Update license key document
      await updateDoc(keyRef, {
        assignedTo: arrayUnion(uid),
        currentUses: increment(1)
      });

      // Calculate expiry date
      const expiry = dayjs().add(keyData.validityDays || 90, "day").toISOString();

      // Update user document
      const userRef = doc(db, "users", uid);
      await updateDoc(userRef, {
        isPremium: true,
        premiumExpiry: expiry
      });

      Alert.alert(`Premium activated`, `valid till ${dayjs(expiry).format("DD MMM YYYY")}`);
      return;
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Something went wrong while activating the key.');
    }
  };

  return (
    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ flexGrow:1, justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full">
        <View className="w-full flex-col justify-start items-start p-4 mb-[100px]">
          <View className="flex  flex-row items-center justify-between mt-5 w-full mb-3">
            <View className="flex flex-row items-center">
              <Image
                source={icons.star}
                className="size-10 rounded-full mr-1"
              />

              <View className="flex flex-col items-start ml-2 justify-center">
                <Text className="text-xs font-rubik text-black-100">
                  Go
                </Text>
                <Text className="text-base font-rubik-medium text-black-300">
                  Premium
                </Text>
              </View>
            </View>
              <TouchableOpacity 
                className="flex flex-row items-center justify-center"
                onPress={() => router.push('/(root)/(tabs)/home')}>
                  <View className="flex-row justify-start items-center gap-2">
                    <Image source={icons.backArrow} className="size-6" />
                    <Text className="text-primary-300 text-lg font-rubik-medium">Back To Home</Text>
                  </View>
              </TouchableOpacity>
          </View>

          <Image source={images.premiumLogo} className='w-full h-[200px] mx-auto' resizeMode='contain'/>

          <View className='w-full'>
            {user.isPremium?
            <Text className='font-rubik-medium text-[14px]'>Your current premium is valid till {dayjs(user.premiumExpiry?.toDate ? user.premiumExpiry.toDate() : new Date(user.premiumExpiry)).format("DD MMM YYYY")}. If you use any other licence key now, the current plan will be replaced with the new one.</Text>:
            <Text className='font-rubik-medium text-[14px]'>You have no active premium.</Text>}
          </View>

          <View className='w-full mt-10'>
            <View className='flex-row justify-start items-center bg-gray-50 shadow-md shadow-zinc-300 rounded-md p-[10px] gap-[10px] mb-[5px]'>
              <Image source={icons.shield} className='h-[25px] w-[25px]'/>
              <TextInput className='text-black flex-1 font-rubik text-[15px] p-[5px] items-center' 
              placeholder='Enter Licence Key eg. XXXXYYZZ'
              value={key} onChangeText={setKey} 
              placeholderTextColor='gray'
              autoCapitalize="characters" 
              ></TextInput>
            </View>
            <TouchableOpacity className='bg-black shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' onPress={activateKey} >
              <View className='flex flex-row items-center justify-center gap-5'>
                  <Image
                      source={icons.star}
                      className='w-5 h-5'
                      resizeMode='contain'
                  />
                  <Text className='text-lg font-rubik-medium text-white'>Activate Premium</Text>
              </View>
            </TouchableOpacity>
          </View>
          

          <View className='w-full mt-[100px] bg-yellow-100 p-[20px] rounded-lg'>
              <Text className='w-full text-center font-rubik-bold text-[16px] mb-5 text-gray-400'>Unlock Everything, Be Limitless.</Text>
              <View className='w-full flex flex-row justify-between mb-7  '>
                <Text className='font-rubik-bold text-[18px]'>Plan</Text>
                <Text className='font-rubik-bold text-[18px]'>Price</Text>
              </View>
              <FlatList
                data={plans}
                keyExtractor={(item) => item.id}
                className='w-full'
                renderItem={({ item }) => (
                  <View className='w-full flex flex-row justify-between mb-3'>
                    <Text className='font-rubik-medium text-[16px]'>{item.name}</Text>
                    <Text className='font-rubik-medium text-[16px]'>₹{item.price}</Text>
                  </View>
                )}
              />
              <TouchableOpacity className='bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-10' onPress={() => Linking.openURL("https://www.acadable.com/classprez/pricing.html")} >
              <View className='flex flex-row items-center justify-center gap-5'>
                  <Image
                      source={icons.star}
                      className='w-5 h-5'
                      resizeMode='contain'
                  />
                  <Text className='text-lg font-rubik-medium text-black'>Get Licence Key</Text>
              </View>
            </TouchableOpacity>
          </View>
          

        </View>

        

        <View className="w-full flex flex-row justify-center pb-[100px]">
            <Text className="w-full text-center font-rubik-medium text-gray-300 text-xl">Classprez by Acadable</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  price: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
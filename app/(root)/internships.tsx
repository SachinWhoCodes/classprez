import InternshipCard from '@/components/InternshipCard';
import icons from '@/constants/icons';
import { useAuth } from '@/context/authContext';
import { db } from '@/firebaseConfig';
import { router } from 'expo-router';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import React from 'react';
import { FlatList, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function InternshipList() {
  const [items, setItems] = React.useState<any[]>([]);
  const { user } = useAuth();

  React.useEffect(() => {
    const q = query(collection(db, 'internships'), orderBy('postedAt', 'desc'), limit(50));
    const unsub = onSnapshot(q, (snap) => {
      const arr: any[] = [];
      snap.forEach(doc => arr.push({ id: doc.id, ...doc.data() }));
      setItems(arr);
    });
    return () => unsub();
  }, []);

  return (
    

    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ flexGrow:1, justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full">
        <View className="w-full flex-col justify-start items-start p-4 mb-[300px]">
          <View className="flex  flex-row items-center justify-between mt-5 w-full mb-3">
            <View className="flex flex-row items-center">
              <Image
                source={icons.bell}
                className="size-10 rounded-full mr-1"
              />

              <View className="flex flex-col items-start ml-2 justify-center">
                <Text className="text-xs font-rubik text-black-100">
                  Open
                </Text>
                <Text className="text-base font-rubik-medium text-black-300">
                  Internships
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

          <View className="w-full flex flex-row justify-start gap-6 items-center mt-10 mb-10">
            <View className="flex flex-row justify-start items-center gap-2">
              <View className="p-[10px] rounded-lg bg-green-400"></View>
              <Text className="font-rubik-medium text-[12px]">Free</Text>
            </View>

            <View className="flex flex-row justify-start items-center gap-2">
              <View className="p-[10px] rounded-lg bg-yellow-400"></View>
              <Text className="font-rubik-medium text-[12px]">Premium Only</Text>
            </View>
          </View>

          <FlatList
            className='w-full'
            data={items}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => <InternshipCard internship={item} isPremiumUser={!!user?.isPremium}/>}
          />

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
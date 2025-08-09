// components/InternshipCard.tsx
import { router } from "expo-router";
import React from "react";
import { Linking, Text, TouchableOpacity, View } from "react-native";

type InternshipCardProps = {
  internship: {
    title: string;
    company: string;
    description?: string;
    type: "free" | "premium";
    applyLink?: string;
  };
  isPremiumUser: boolean;
};

export default function InternshipCard({
  internship,
  isPremiumUser,
}: InternshipCardProps) {
  const isPremiumPost = internship.type === "premium";
  const applyLinkUrl = internship.applyLink? internship.applyLink : "https://acadable.com/classprez.html";

  if (isPremiumPost && !isPremiumUser) {
    // Blurred card for free users
    return (

      <View className="w-full bg-white p-3 rounded-md shadow-zinc-100 shadow-lg">
      <View className="p-4 mb-2 bg-white shadow-lg shadow-zinc-300 rounded-lg w-full flex-row justify-start items-start gap-3">
        {/* Importance Color */}
        <View className="flex-col justify-start items-start pt-[14px]">
          <View className={`p-[12px] rounded-lg bg-orange-300`}></View>
        </View>

        {/* Task Content */}
        <View className="flex-1 bg-white p-4 flex-col justify-start">
          <Text className="font-rubik-bold text-[15px]">{internship.title}</Text>
          <View className="w-full py-[30px] bg-gray-200 rounded-md flex flex-col justify-center items-center">
            <Text className="font-rubik-medium text-gray-400 text-sm">This Post Is Locked</Text>
            <Text className="font-rubik-medium text-gray-500 text-md">Go Premium To View This</Text>
          </View>

          <View className="flex-row justify-between flex-wrap gap-4 mt-7">
              <TouchableOpacity className='bg-yellow-400 shadow-lg shadow-zinc-300 rounded-md w-full py-3' onPress={() => router.push('/(root)/go-premium')}>
                <View className='flex flex-row items-center justify-center gap-5'>
                  <Text className='text-sm font-rubik-medium text-white'>Go Premium</Text>
                </View>
              </TouchableOpacity>
          </View>

        </View>
      </View>
      
    </View>
    );
  }

  return (
    <View className="w-full bg-white p-3 rounded-md shadow-zinc-100 shadow-lg">
      <View className="p-4 mb-2 bg-white shadow-lg shadow-zinc-300 rounded-lg w-full flex-row justify-start items-start gap-3">
        {/* Importance Color */}
        <View className="flex-col justify-start items-start pt-[14px]">
          {internship.type === 'free'?
          <View className={`p-[12px] rounded-lg bg-green-400`}></View>:
          <View className={`p-[12px] rounded-lg bg-yellow-300`}></View>
          }
          
        </View>

        {/* Task Content */}
        <View className="flex-1 bg-white p-4 flex-col justify-start">
          <Text className="font-rubik-bold text-[15px]">{internship.title}</Text>
          <Text className='mt-1 text-sm font-rubik-medium' >{internship.company}</Text>
          <Text className="text-md font-rubik-medium text-gray-500 mt-3">{internship.description}</Text>


          {/* Buttons */}
          <View className="flex-row justify-between flex-wrap gap-4 mt-7">
          
              <TouchableOpacity className='bg-green-400 shadow-lg shadow-zinc-300 rounded-md w-full py-3' onPress={() => Linking.openURL(`${applyLinkUrl}`)}>
                <View className='flex flex-row items-center justify-center gap-5'>
                  <Text className='text-sm font-rubik-medium text-white'>Apply</Text>
                </View>
              </TouchableOpacity>

          </View>
        </View>
      </View>
      
    </View>
  );
}

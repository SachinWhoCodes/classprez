import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const Subjects = () => {
  return (
    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: "flex-start", alignItems: "center" }} className="w-full h-full">
        <View className="w-full flex-col justify-start items-start p-4 mb-40">
          <Text>Hello su</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Subjects;
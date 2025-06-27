import icons from "@/constants/icons";
import { Tabs } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";

const TabIcon = ({focused, icon, title}: { focused: boolean; icon: any; title: string}) => (
  <View className="flex-1 mt-3 flex flex-col items-center">
    <Image source={icon} tintColor={focused ? '#0061FF' : '#000000'} resizeMode="contain" className="size-6"/>

    <Text className={`${focused ? 'text-primary-300 font-rubik-medium ' : 'text-black-200 font-rubik'} text-xs w-full text-center mt-1`}>
      {title}
    </Text>
  </View>
);

export default function Layout() {
  return <Tabs screenOptions={{
    tabBarShowLabel: false,
    tabBarStyle: {
      backgroundColor: 'white',
      position: 'absolute',
      borderTopColor: '#0061FF1A',
      borderTopWidth: 1,
      minHeight: 70,
    }
  }}>

    

   <Tabs.Screen
      name="food"
      options={{
      title: "Food",
      headerShown: false,
      tabBarIcon: ({ focused }) => (
        <TabIcon icon={icons.home} focused={focused} title="Food" />
      )
    }}
  />


    <Tabs.Screen 
      name="rooms"
      options={{
        title: 'Rooms',
        headerShown: false,
        tabBarIcon: ({focused}) => (
          <TabIcon icon={icons.home} focused={focused} title="Rooms" />
        )
      }}
    />

    <Tabs.Screen 
      name="your-orders"
      options={{
        title: 'History',
        headerShown: false,
        tabBarIcon: ({focused}) => (
          <TabIcon icon={icons.home} focused={focused} title="History" />
        )
      }}
    />


    <Tabs.Screen 
      name="account"
      options={{
        title: 'Account',
        headerShown: false,
        tabBarIcon: ({focused}) => (
          <TabIcon icon={icons.home} focused={focused} title="Account" />
        )
      }}
    />

  </Tabs>;
}

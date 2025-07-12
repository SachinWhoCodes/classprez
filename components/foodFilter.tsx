import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";

const categories = [
  { title: "All", category: "All" },
  { title: "Pizza", category: "PIZZA" },
  { title: "Veg Starter", category: "VEG STARTER" },
  { title: "Pasta", category: "PASTA" },
  { title: "Noodles", category: "NOODLES" },
  { title: "South Indian", category: "SOUTH INDIAN" },
  { title: "Breakfast", category: "BREAKFAST" },
  { title: "Burger's sandwich", category: "BURGER'S SANDWICH" },
  { title: "Indian Bread", category: "INDIAN BREAD" },
  { title: "Chinese", category: "CHINESE" }
];

const FoodFilters = () => {
  const params = useLocalSearchParams<{ filter?: string }>();
  const [selectedCategory, setSelectedCategory] = useState(
    params.filter || "All"
  );

  const handleCategoryPress = (category: string) => {
    if (selectedCategory === category) {
      setSelectedCategory("");
      router.setParams({ filter: "" });
      return;
    }

    setSelectedCategory(category);
    router.setParams({ filter: category });
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mt-3 mb-2"
    >
      {categories.map((item, index) => (
        <TouchableOpacity
          onPress={() => handleCategoryPress(item.category)}
          key={index}
          className={`flex flex-col items-start mr-4 px-4 py-2 rounded-full ${
            selectedCategory === item.category
              ? "bg-orange-300"
              : "bg-orange-100 border border-orange-200"
          }`}
        >
          <Text
            className={`text-sm ${
              selectedCategory === item.category
                ? "text-white font-rubik-bold mt-0.5"
                : "text-black-300 font-rubik"
            }`}
          >
            {item.title}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default FoodFilters;
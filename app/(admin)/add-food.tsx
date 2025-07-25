import icons from '@/constants/icons';
import { Picker } from '@react-native-picker/picker';
import { router } from 'expo-router';
import { doc, setDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import { Alert, Button, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from '../../firebaseConfig';

export default function AddFoodScreen({ navigation }){
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setfinalPrice] = useState('');
  const [selectedValue, setSelectedValue] = useState('Breakfast');
  const [foodId, setfoodId] = useState(Date.now().toString());

  const handleAddfood = async () => {
    // Basic validation
    if (!name || !price || !description) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    if (isNaN(parseFloat(price))) {
      Alert.alert('Error', 'Price must be a valid number');
      return;
    }
    if (imageUrl && !imageUrl.startsWith('https://')) {
      Alert.alert('Error', 'Image URL must start with https://');
      return;
    }

    const foodData = {
      id: foodId,
      available: true,
      name,
      price: parseFloat(price),
      discount: parseFloat(discount),
      finalPrice: parseFloat(finalPrice),
      description,
      category: selectedValue,
      imageUrl: imageUrl || 'https://hinduintellectual.com/images/placeholder.jpg', // Fallback image
    };

    try {
      await setDoc(doc(db, "foodMenu", foodData.id), foodData);
      Alert.alert('Success', 'food added successfully!');
      // Reset form
      setName('');
      setPrice('');
      setDescription('');
      setImageUrl('');
      setDiscount('');
      setfinalPrice('');
      setSelectedValue('Breakfast');
      setfoodId(Date.now().toString());
    //   navigation.goBack(); // Navigate back to FoodList
    } catch (error) {
      console.error('Error adding food:', error);
      Alert.alert('Error', 'Failed to add food. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <View className="w-full bg-white mb-4">
          <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
              <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                  <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
              </TouchableOpacity>
              <Text className="text-[18px] font-rubik-bold text-black justify-center">Add Food Items</Text>
          </View>
      </View>

      <TextInput
        style={styles.input}
        placeholder="food Name"
        value={name}
        onChangeText={setName}
        placeholderTextColor={'black'}
      />
      <TextInput
        style={styles.input}
        placeholder="Price "
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        placeholderTextColor={'black'}
      />
      <TextInput
        style={styles.input}
        placeholder="Discount"
        value={discount}
        onChangeText={setDiscount}
        keyboardType="numeric"
        placeholderTextColor={'black'}
        />


        <TextInput
            style={styles.input}
            placeholder="FInal Price"
            value={finalPrice}
            onChangeText={setfinalPrice}
            keyboardType="numeric"
            placeholderTextColor={'black'}
        />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        placeholderTextColor={'black'}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL (e.g., https://hinduintellectual.com/images/gile.png)"
        value={imageUrl}
        onChangeText={setImageUrl}
        placeholderTextColor={'black'}
      />

    <Picker 
    selectedValue={selectedValue} 
    selectionColor={'black'}
    dropdownIconColor={'black'}
    dropdownIconRippleColor={'black'}
    onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)} 
    style={styles.input}>
      <Picker.Item label="Breakfast" value="Breakfast" />
      <Picker.Item label="Salad" value="Salad" />
      <Picker.Item label="Indian Bread" value="Indian Bread" />
      <Picker.Item label="Noodles" value="Noodles" />
      <Picker.Item label="South Indian" value="South Indian" />
      <Picker.Item label="Pasta" value="Pasta" />
      <Picker.Item label="Soya Chaap" value="Soya Chaap" />
      <Picker.Item label="Papad" value="Papad" />
      <Picker.Item label="Veg Starter" value="Veg Starter" />
      <Picker.Item label="Soup" value="Soup" />
      <Picker.Item label="Burger's Sandwich" value="Burger's Sandwich" />
      <Picker.Item label="Pizza" value="Pizza" />
      <Picker.Item label="Chinese" value="Chinese" />
      <Picker.Item label="Paneer" value="Paneer" />
      <Picker.Item label="Sabji" value="Sabji" />
      <Picker.Item label="Rice" value="Rice" />
      <Picker.Item label="Raita" value="Raita" />
      <Picker.Item label="Dal" value="Dal" />
      <Picker.Item label="Shakes" value="Shakes" />
      <Picker.Item label="Ice Cream" value="Ice Cream" />
      <Picker.Item label="Sweets" value="Sweets" />
    </Picker>

      <Button title="Add food" onPress={handleAddfood} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
});


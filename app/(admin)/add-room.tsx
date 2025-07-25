import icons from '@/constants/icons';
import { router } from 'expo-router';
import { doc, setDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import { Alert, Button, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from '../../firebaseConfig';

export default function AddRoomScreen({ navigation }){
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setfinalPrice] = useState('');
  const [roomId, setRoomId] = useState(Date.now().toString());

  const handleAddRoom = async () => {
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

    const roomData = {
      id: roomId,
      name,
      price: parseFloat(price),
      discount: parseFloat(discount),
      finalPrice: parseFloat(finalPrice),
      description,
      availability: true,
      ac: true,
      featured: true,
      imageUrl: imageUrl || 'https://hinduintellectual.com/images/placeholder.jpg', // Fallback image
    };

    try {
      await setDoc(doc(db, "hotelRooms", roomData.id), roomData);
      Alert.alert('Success', 'Room added successfully!');
      // Reset form
      setName('');
      setPrice('');
      setDescription('');
      setImageUrl('');
      setfinalPrice('');
      setDiscount('')
      setRoomId(Date.now().toString());
    //   navigation.goBack(); // Navigate back to HotelRoomList
    } catch (error) {
      console.error('Error adding room:', error);
      Alert.alert('Error', 'Failed to add room. Please try again.');
    }
  };

  return (
    <View style={styles.container}>

      <View className="w-full bg-white mb-4">
          <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
              <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                  <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
              </TouchableOpacity>
              <Text className="text-[18px] font-rubik-bold text-black justify-center">Add Rooms</Text>
          </View>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Room Name"
        value={name}
        onChangeText={setName}
        placeholderTextColor={'black'}
      />
      <TextInput
        style={styles.input}
        placeholder="Price per Night"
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
      <Button title="Add Room" onPress={handleAddRoom} />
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


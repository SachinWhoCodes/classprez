import icons from '@/constants/icons';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Button, Dimensions, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocationContext } from '../../context/locationContext';



export default function LocationSelectorScreen() {
  const { addLocation } = useLocationContext(); 
  const [region, setRegion] = useState(null);
  const [city, setCity] = useState('Karera, Madhya Pradesh');
  const [loading, setLoading] = useState(true);
  const allowedCity = 'Karera'; 
  const mapRef = useRef(null);
  const [firstLineAdd, setFirstLineAdd] = useState('');
  const [secondLineAdd, setSecondLineAdd] = useState('');
  const [landmark, setLandmark] = useState('');
  const [isMapSet, setIsMapSet] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission to access location was denied');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      setLoading(false);
    })();
  }, []);

  // useEffect(() => {
    
  // }, [locationC, isLocationLoaded, isLocationSet]);

  const getCityFromMapCenter = async () => {
    if (!mapRef.current) return;

    const center = await mapRef.current.getCamera();
    const [place] = await Location.reverseGeocodeAsync({
      latitude: center.center.latitude,
      longitude: center.center.longitude,
    });

    setCity(place?.city || '');
    return place?.city || '';
  };

  const handleConfirm = async () => {
    const selectedCity = await getCityFromMapCenter();
    if (selectedCity?.toLowerCase() === allowedCity.toLowerCase()) {
      setIsMapSet(true);
      // Continue to place the order...
    } else {
      Alert.alert('Sorry', `we only deliver in ${allowedCity}. You selected ${selectedCity}.`);
    }
  };


  const handleSaveAddress = () => {

    if(firstLineAdd === '' && secondLineAdd === ''){
      Alert.alert("Insufficient Details", "Please Add complete address details!!");
      return;
    }

    const addressObject = {
      latitude: region.latitude,
      longitude: region.longitude,
      firstLine: firstLineAdd,
      secondLine: secondLineAdd,
      landmarkOp: landmark,
      cityState: city
    }

    addLocation(addressObject);

    router.push("/(root)/checkout");

  }


  const unlockMap = () => {
    setIsMapSet(false);
  }

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const windowHeight = Dimensions.get("window").height;

  return (
    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center'}} className="w-full h-full p-3">
        <View className="w-full bg-white mb-4">
          <View className="w-full flex flex-row justify-start items-center p-4 gap-3 mt-2  bg-white">
              <TouchableOpacity onPress={() => router.back()} className="flex flex-row items-center justify-center">
                  <Image source={icons.backArrow} className="h-7 w-7 px-4" resizeMode="contain"></Image>
              </TouchableOpacity>
              <Text className="text-[18px] font-rubik-bold text-black justify-center">Delivery Address</Text>
          </View>
      </View>
        <View className="w-full rounded-[15px] border-2 overflow-hidden border-green-500" style={{ height: windowHeight / 2 }}>
          <MapView
            ref={mapRef}
            style={{ flex: 1 }}
            initialRegion={region}
            onRegionChangeComplete={setRegion}
            scrollEnabled={!isMapSet}
          >
            {/* Show marker at center */}
            <Marker coordinate={region} />
          </MapView>
          {isMapSet
          ? <View className="absolute bottom-5 left-5 right-5 bg-white p-4 rounded-xl shadow-md">
            <Text className="text-center mb-2 text-green-600 font-rubik">Location Confirmed, Unlock map to readjust</Text>
            <Button title="Unlock Map" onPress={unlockMap} />
          </View>
          : <View className="absolute bottom-5 left-5 right-5 bg-white p-4 rounded-xl shadow-md">
            <Text className="text-center mb-2 font-rubik">Adjust the map to set your location</Text>
            <Button title="Confirm Location" onPress={handleConfirm} />
          </View>}
        </View>

        <View className='flex-col w-full p-4 justify-start items-center gap-1'>
          <Text className='font-rubik-bold'>Your Cordinates</Text>
          <Text className='font-rubik'>{region.latitude} | {region.longitude}</Text>
        </View>


        {isMapSet
        ? <View className='w-full flex-col justify-start items-start p-1 gap-3 mt-4'>
          <Text className='text-[16px] font-rubik-bold text-primary-300 text-center w-full mb-3'>Add Detailed Address</Text>

          <TextInput
            className='w-full px-4 py-4 rounded-md border-1 bg-gray-100 border-gray-300 font-rubik'
            placeholder="House, Flat, Building Name/Number"
            value={firstLineAdd}
            onChangeText={setFirstLineAdd}
          />

          <TextInput
          className='w-full px-4 py-4 rounded-md border-1 bg-gray-100 border-gray-300 font-rubik'
            placeholder="Area, Colony, Street Name"
            value={secondLineAdd}
            onChangeText={setSecondLineAdd}
          />

          <TextInput
          className='w-full px-4 py-4 rounded-md border-1 bg-gray-100 border-gray-300 font-rubik'
            placeholder="Landmark (optional)"
            value={landmark}
            onChangeText={setLandmark}
          />
          

          <TextInput
          className='w-full px-4 py-4 rounded-md border-1 bg-gray-100 border-gray-300 font-rubik'
            placeholder="City & State"
            value={city}
            onChangeText={setCity}
          />


          <TouchableOpacity className='w-full mt-6 mb-40 ' onPress={handleSaveAddress}>
            <View className='w-full p-5 bg-orange-400 rounded-lg text-white flex-row justify-center'>
              <Text className='text-white text-[16px] font-rubik-bold'>Save & Continue</Text>
            </View>
          </TouchableOpacity>
        </View>
        : <View>
            <Text className='font-rubik-medium text-primary-300'>Please confirm location on the map to proceed</Text>
          </View>}


      </ScrollView>
    </SafeAreaView>
    
  );
}

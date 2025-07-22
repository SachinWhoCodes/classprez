// components/BannerSlider.js
import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, View } from 'react-native';
import Carousel from 'react-native-snap-carousel';
import { db } from '../firebaseConfig';

const { width } = Dimensions.get('window');

const BannerSlider = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const bannersCollection = collection(db, 'banners');
        const snapshot = await getDocs(bannersCollection);

        const bannerList = snapshot.docs.map(doc => doc.data().url);
        setBanners(bannerList);
      } catch (error) {
        console.error("Error fetching banners: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  const renderItem = ({ item }) => (
    <Image
      source={{ uri: item }}
      style={{
        width: width * 0.9,
        height: 200,
        borderRadius: 10,
        resizeMode: 'cover',
        marginVertical: 10,
      }}
    />
  );

  if (loading) return <ActivityIndicator size="large" color="#000" />;

  return (
    <View>
      <Carousel
        data={banners}
        renderItem={renderItem}
        sliderWidth={width}
        itemWidth={width * 0.9}
        autoplay
        loop
      />
    </View>
  );
};

export default BannerSlider;

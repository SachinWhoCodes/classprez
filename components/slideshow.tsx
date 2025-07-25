import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, FlatList, Image, View } from 'react-native';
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

  if (loading) return <ActivityIndicator size="large" color="#000" />;

  return (
    <View style={{ width, height: 200 }} className='pt-5 mb-10 rounded-lg'>
      <FlatList
        data={banners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, idx) => idx.toString()}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={{ width: width-60, height: 200, borderRadius: 12, marginRight:20}}
            resizeMode="cover"
          />
        )}
      />
    </View>
  );
};

export default BannerSlider;
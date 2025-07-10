const { createContext, useState, useContext } = require("react");
import * as Location from 'expo-location';
import { useEffect } from 'react';
import { Alert } from 'react-native';

const MapContext = createContext();


export const MapContextProvider = ({children}) => {
    const [region, setRegion] = useState(null);
    const [isLocationFetched, setIsLocationFetched] = useState(false);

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
            setIsLocationFetched(true);
        })();
    }, []);

    return (<MapContext.Provider value={{
        isLocationFetched,
        region,
        setRegion
    }}>
        {children}
    </MapContext.Provider>);
} 


export const useMapContext = () => {
    return useContext(MapContext);
}
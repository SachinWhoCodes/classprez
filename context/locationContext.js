import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";

const LocationContext = createContext();

export const LocationContextProvider = ({ children }) => {
    const [locationC, setLocation] = useState({});
    const [isLocationSet, SetIsLocationSet] = useState(false);
    const [isLocationLoaded, SetIsLocationLoaded] = useState(false);

    useEffect(() => {
        const loadLocation = async () => {
            try {
                const storedLocation = await AsyncStorage.getItem('location');
                if (storedLocation) {
                    setLocation(JSON.parse(storedLocation));
                    SetIsLocationSet(true);
                }
            } catch (e) {
                console.error("Error while retrieving location data from async storage", e);
            } finally {
                SetIsLocationLoaded(true);
            }
        };

        loadLocation(); // ✅ CALL THE FUNCTION
    }, []);

    useEffect(() => {
        if (locationC) {
            AsyncStorage.setItem('location', JSON.stringify(locationC));
        }
    }, [locationC]); // ✅ Correct dependency

    const addLocation = (item) => {
        if (!isLocationLoaded) return;
        setLocation(item);
        SetIsLocationSet(true); // ✅ Proper setter
        SetIsLocationLoaded(true);
    };

    return (
        <LocationContext.Provider value={{
            addLocation,
            locationC,
            isLocationSet,
            isLocationLoaded
        }}>
            {children}
        </LocationContext.Provider>
    );
};

export const useLocationContext = () => {
    return useContext(LocationContext);
};

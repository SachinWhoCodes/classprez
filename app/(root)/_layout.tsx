import { CartProvider } from "@/context/cartContext";
import { LocationContextProvider } from "@/context/locationContext";
import { MapContextProvider } from "@/context/mapContext";
import { Slot } from "expo-router";
import React from "react";


export default function Layout() {
  return <CartProvider>
    <MapContextProvider>
      <LocationContextProvider>
         <Slot />
      </LocationContextProvider>
    </MapContextProvider>
  </CartProvider>;
}

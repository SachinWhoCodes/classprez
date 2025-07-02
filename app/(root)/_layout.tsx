import { CartProvider } from "@/context/cartContext";
import { LocationContextProvider } from "@/context/locationContext";
import { Slot } from "expo-router";
import React from "react";


export default function Layout() {
  return <CartProvider>
    <LocationContextProvider>
      <Slot />
    </LocationContextProvider>
  </CartProvider>;
}

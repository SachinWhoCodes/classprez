import { CartProvider } from "@/context/cartContext";
import { Slot } from "expo-router";
import React from "react";


export default function Layout() {
  return <CartProvider>
    <Slot/>
  </CartProvider>;
}

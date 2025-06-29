import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';


const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        AsyncStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        const loadCart = async () => {
            try {
                const storedCart = await AsyncStorage.getItem('cart');
                if (storedCart) {
                    setCart(JSON.parse(storedCart));
                } else {
                    console.log("empty cart");
                }
            } catch (error) {
                console.error("Failed to load cart from storage", error);
            }
        };

        loadCart();
    }, []);

    const addToCart = async (item) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
            if(existingItem){
                return prevCart.map(cartItem => 
                    cartItem.id === item.id
                    ? {...cartItem, quantity: cartItem.quantity + 1}
                    : cartItem
                );
            }

            return [...prevCart, {...item, quantity: 1}];

        });

        // await AsyncStorage.setItem('cart', JSON.stringify(cart));
    }

    const removeFromCart = async (itemId) => {
        await setCart((prevCart) => prevCart.filter(item => item.id !== itemId));
        // await AsyncStorage.setItem('cart', JSON.stringify(cart));
    }

    const updateQuantity = async (itemId, quantity) => {
        if(quantity <= 0){
            return removeFromCart(itemId);
        } else {
            setCart((prevCart) => {
                const updatedCart = prevCart.map((item) =>
                    item.id === itemId ? { ...item, quantity } : item
                );
                // AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
                return updatedCart;
            });
        }
        // AsyncStorage.setItem('cart', JSON.stringify(cart));
    }

    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + item.finalPrice * item.quantity, 0);
    }

    return <CartContext.Provider value={{
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        cart,
        setCart
    }}>
        {children}
    </CartContext.Provider>
}


export const useCart = () => {
    return useContext(CartContext);
}
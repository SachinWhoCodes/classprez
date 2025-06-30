import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';


const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([]);
    const [cartLoaded, setCartLoaded] = useState(false);

    

    useEffect(() => {
        const loadCart = async () => {
            try {
                const storedCart = await AsyncStorage.getItem('cart');
                if (storedCart) {
                    setCart(JSON.parse(storedCart));
                }
            } catch (error) {
                console.error("Failed to load cart from storage", error);
            } finally {
                setCartLoaded(true); 
            }
        };
        loadCart();
    }, []);


    useEffect(() => {
        if (cartLoaded) {
            AsyncStorage.setItem('cart', JSON.stringify(cart));
        }
    }, [cart, cartLoaded]);

    const addToCart = (item) => {
        if (!cartLoaded) return;
        setCart((prevCart) => {
            const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
            if (existingItem) {
                return prevCart.map(cartItem =>
                    cartItem.id === item.id
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                );
            }
            return [...prevCart, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (itemId) => {
        if (!cartLoaded) return;
        setCart((prevCart) => prevCart.filter(item => item.id !== itemId));
    };

    const updateQuantity = (itemId, quantity) => {
        if (!cartLoaded) return;
        if (quantity <= 0) {
            removeFromCart(itemId);
        } else {
            setCart((prevCart) => {
                return prevCart.map(item =>
                    item.id === itemId ? { ...item, quantity } : item
                );
            });
        }
    };

    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + item.finalPrice * item.quantity, 0);
    };

    const getTotalNoDiscountPrice = () => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const getDiscount = () => {
        return cart.reduce((total, item) => total + item.discount * item.quantity, 0);
    };


    return (
        <CartContext.Provider value={{
            addToCart,
            removeFromCart,
            updateQuantity,
            getTotalPrice,
            cart,
            setCart,
            cartLoaded,
            getTotalNoDiscountPrice,
            getDiscount
        }}>
            {children}
        </CartContext.Provider>
    );
}


export const useCart = () => {
    return useContext(CartContext);
}
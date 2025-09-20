
import React, { createContext, useState, ReactNode } from 'react';
import { CartContextType, CartItem, Medication } from '../types';

export const CartContext = createContext<CartContextType | null>(null);

interface CartProviderProps {
    children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (medication: Medication) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.medication.id === medication.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.medication.id === medication.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { medication, quantity: 1 }];
        });
    };

    const removeFromCart = (medicationId: number) => {
        setCart(prevCart => prevCart.filter(item => item.medication.id !== medicationId));
    };

    const clearCart = () => {
        setCart([]);
    };
    
    const getCartTotal = () => {
        return cart.reduce((total, item) => total + item.medication.price * item.quantity, 0);
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getCartTotal }}>
            {children}
        </CartContext.Provider>
    );
};

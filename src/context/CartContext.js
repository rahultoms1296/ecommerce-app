// src/context/CartContext.js
import React, { createContext, useContext, useState } from "react";

// 1. Make the context "box"
const CartContext = createContext();

// 2. The provider component you wrap your app in
export function CartProvider({ children }) {
  // useState 
  const [cart, setCart] = useState([]);

  // add item to cart
  const addToCart = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  // remove item by index
  const removeFromCart = (index) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  // clear the cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

// 3. Helper hook for consuming the cart in any component
export const useCart = () => useContext(CartContext);

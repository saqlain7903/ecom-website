import { createContext, useState } from "react";
import api from "../../frontend/src/api/axios";
export const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const addToCart = async (product) => {
    await api.post("/cart/add", product);
  };
  return (
    <CartContext.Provider value={{ cart, setCart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);

 
  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) {
      setUserId(storedUserId);
    }

    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }

    
    const handleStorageChange = () => {
      const updatedUserId = localStorage.getItem("userId");
      if (updatedUserId) {
        setUserId(updatedUserId);
      }

      const updatedCart = localStorage.getItem("cart");
      if (updatedCart) {
        setCart(JSON.parse(updatedCart));
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  
  const addToCart = async (product, quantity = 1) => {
    const currentUserId = userId || localStorage.getItem("userId");

    if (!currentUserId) {
      alert("Please login first");
      return { success: false, message: "Please login" };
    }

    try {
      const existingItem = cart.find((item) => item._id === product._id);

      let updatedCart;
      if (existingItem) {
        
        updatedCart = cart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        
        updatedCart = [
          ...cart,
          {
            _id: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity,
          },
        ];
      }

      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { success: true, message: "Added to cart!" };
    } catch (err) {
      console.error("Error adding to cart:", err);
      return { success: false, message: "Failed to add to cart" };
    }
  };

  
  const removeFromCart = (productId) => {
    const updatedCart = cart.filter((item) => item._id !== productId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    const updatedCart = cart.map((item) =>
      item._id === productId ? { ...item, quantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  
  const clearCart = () => {
    setCart([]);
    localStorage.setItem("cart", JSON.stringify([]));
  };

  
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  
  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  
  const placeOrder = async (paymentMethod = "COD") => {
    const currentUserId = userId || localStorage.getItem("userId");

    if (!currentUserId) {
      return { success: false, message: "Please login" };
    }

    if (cart.length === 0) {
      return { success: false, message: "Cart is empty" };
    }

    try {
      setLoading(true);
     const res = await axios.post("http://localhost:3001/api/order/place", {
  user: currentUserId,   
  items: cart.map(item => ({
    product: item._id,
    quantity: item.quantity,
    price: item.price
  })),
  total: getTotalPrice(),
  paymentMethod,
});


      if (res.data.status === "success") {
        clearCart();
        return {
          success: true,
          message: "Order placed successfully!",
          orderId: res.data.orderId,
        };
      }
    } catch (err) {
      console.error("Error placing order:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to place order",
      };
    } finally {
      setLoading(false);
    }
  };


  const getUserOrders = async () => {
    const currentUserId = userId || localStorage.getItem("userId");

    if (!currentUserId) return { success: false, orders: [] };

    try {
      const res = await axios.get(
        `http://localhost:3001/api/order/user/${currentUserId}`
      );
      if (res.data.status === "success") {
        return { success: true, orders: res.data.orders };
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      return { success: false, orders: [] };
    }
  };

  const value = {
    cart,
    userId,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getCartCount,
    placeOrder,
    getUserOrders,
    setUserId,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};


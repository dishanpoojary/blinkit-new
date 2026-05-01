import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart 
  } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Add some products to get started!</p>
          <button onClick={() => navigate("/home")} className="continue-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>My Cart</h1>
        <button onClick={() => navigate("/home")} className="continue-btn">
          Continue Shopping
        </button>
      </div>

      <div className="cart-items-section">
        {cart.map((item) => (
          <div key={item._id} className="cart-item">
            <img src={item.image} alt={item.name} className="item-image" />

            <div className="item-details">
              <h3>{item.name}</h3>
              <p className="item-price-label">₹{item.price}</p>
            </div>

            <div className="item-quantity">
              <button
                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                className="qty-btn"
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                className="qty-btn"
              >
                +
              </button>
            </div>

            <div className="item-total-price">
              ₹{item.price * item.quantity}
            </div>

            <button
              onClick={() => removeFromCart(item._id)}
              className="remove-btn"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <button onClick={clearCart} className="clear-cart-btn">
          Clear Cart
        </button>
        <button onClick={() => navigate("/checkout")} className="checkout-btn">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;


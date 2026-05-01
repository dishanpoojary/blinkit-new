import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getTotalPrice, clearCart } = useContext(CartContext);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");

  if (cart.length === 0) {
    return (
      <div className="checkout-container">
        <div className="empty-cart-message">
          <h2>Your Cart is Empty</h2>
          <p>Add some products before checking out!</p>
          <button onClick={() => navigate("/home")} className="continue-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const subtotal = getTotalPrice();
  const gst = Math.round(subtotal * 0.18 * 100) / 100; // 18% GST
  const grandTotal = subtotal + gst;

  const handleProceedToPayment = async (e) => {
    e.preventDefault();

    // Validate form
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.pincode
    ) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        alert("Please login to continue");
        navigate("/login");
        return;
      }

      // Create order first
      const orderResponse = await axios.post(
        "http://localhost:3001/api/order/place",
        {
          userId: userId,
          items: cart,
          total: grandTotal,
          paymentMethod: paymentMethod,
        }
      );

      if (orderResponse.data.status === "success") {
        const orderId = orderResponse.data.orderId;

        // Clear cart after successful order creation
        clearCart();

        // If payment method is online (Stripe), navigate to payment page
        if (paymentMethod === "online") {
          navigate(`/payment/${orderId}`);
        } else {
          // For COD, show success and redirect to orders
          alert("Order placed successfully!");
          navigate("/orders");
        }
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert(error.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        {/* Left Side - Shipping Details */}
        <div className="shipping-section">
          <h2>Shipping Details</h2>
          <form onSubmit={handleProceedToPayment}>
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter your address"
                rows="4"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Enter city"
                />
              </div>

              <div className="form-group">
                <label htmlFor="state">State</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder="Enter state"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="pincode">Pincode</label>
              <input
                type="text"
                id="pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                placeholder="Enter pincode"
              />
            </div>

            {/* Payment Method Selection */}
            <div className="form-group payment-method-group">
              <label>Payment Method</label>
              <div className="payment-options">
                <div className="option">
                  <input
                    type="radio"
                    id="cod"
                    name="paymentMethod"
                    value="COD"
                    checked={paymentMethod === "COD"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <label htmlFor="cod" className="option-label">
                    Cash on Delivery (COD)
                  </label>
                </div>
                <div className="option">
                  <input
                    type="radio"
                    id="online"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === "online"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <label htmlFor="online" className="option-label">
                    Online Payment
                  </label>
                </div>
              </div>
            </div>

            <button type="submit" className="proceed-btn" disabled={loading}>
              {loading ? "Processing..." : "Proceed"}
            </button>
          </form>
        </div>

        {/* Right Side - Order Summary */}
        <div className="summary-section">
          <h2>Order Summary</h2>
          <div className="order-items">
            {cart.map((item) => (
              <div key={item._id} className="summary-item">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                </div>
                <div className="item-total">
                  <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="summary-divider"></div>

          <div className="summary-calculation">
            <div className="summary-row">
              <span>Total</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>GST (18%)</span>
              <span>₹{gst.toLocaleString()}</span>
            </div>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-row grand-total">
            <span>Grand Total</span>
            <span>₹{grandTotal.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

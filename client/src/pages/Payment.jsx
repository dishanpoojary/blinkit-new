import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import axios from "axios";
import "./Payment.css";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ orderId, amount, onSuccess }) => {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Create payment intent
    const createPaymentIntent = async () => {
      try {
        const response = await axios.post(
          "http://localhost:3001/api/payment/create-payment-intent",
          {
            amount: amount,
            orderId: orderId,
          }
        );
        setClientSecret(response.data.clientSecret);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to create payment intent");
      }
    };

    if (orderId && amount) {
      createPaymentIntent();
    }
  }, [orderId, amount]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      setError("Payment system not ready");
      return;
    }

    setLoading(true);
    setError("");

    const cardElement = elements.getElement(CardElement);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
          },
        }
      );

      if (error) {
        setError(error.message);
        setLoading(false);
      } else if (paymentIntent.status === "succeeded") {
        // Confirm payment on backend
        try {
          const confirmResponse = await axios.post(
            "http://localhost:3001/api/payment/confirm-payment",
            {
              orderId: orderId,
              paymentIntentId: paymentIntent.id,
            }
          );

          if (confirmResponse.data.status === "success") {
            alert("Payment successful! Order confirmed.");
            navigate("/orders");
          }
        } catch (confirmError) {
          setError(confirmError.response?.data?.message || "Payment confirmation failed");
          setLoading(false);
        }
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="payment-form">
      <div className="form-group">
        <label htmlFor="card">Card Details</label>
        <div id="card" className="card-element-wrapper">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": {
                    color: "#aab7c4",
                  },
                },
                invalid: {
                  color: "#fa755a",
                },
              },
            }}
          />
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <button type="submit" disabled={!stripe || loading} className="pay-btn">
        {loading ? "Processing..." : `Pay ₹${amount.toFixed(2)}`}
      </button>

      <button
        type="button"
        onClick={() => navigate("/checkout")}
        className="back-btn"
      >
        Back to Checkout
      </button>
    </form>
  );
};

export default function PaymentPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch order details
    const fetchOrder = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3001/api/order/details/${orderId}`
        );
        setOrderDetails(response.data.order);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch order:", error);
        setLoading(false);
        navigate("/cart");
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId, navigate]);

  if (loading) {
    return (
      <div className="payment-container">
        <div className="loading">Loading payment details...</div>
      </div>
    );
  }

  if (!orderDetails) {
    return (
      <div className="payment-container">
        <div className="error">Order not found</div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-content">
        {/* Left: Payment Form */}
        <div className="payment-section">
          <h2>Complete Your Payment</h2>
          <Elements stripe={stripePromise}>
            <CheckoutForm
              orderId={orderId}
              amount={orderDetails.total}
              onSuccess={() => navigate("/orders")}
            />
          </Elements>
        </div>

        {/* Right: Order Summary */}
        <div className="order-summary-section">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {orderDetails.items.map((item) => (
              <div key={item._id} className="summary-item">
                <div className="item-info">
                  <span className="item-name">
                    {item.product?.name || "Product"}
                  </span>
                  <span className="item-qty">Qty: {item.quantity}</span>
                </div>
                <span className="item-total">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total Amount</span>
            <span className="total-price">
              ₹{orderDetails.total.toLocaleString()}
            </span>
          </div>

          <div className="payment-method">
            <p>
              <strong>Payment Method:</strong> {orderDetails.paymentMethod}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

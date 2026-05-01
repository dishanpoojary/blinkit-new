import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Orders.css";

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    fetchOrders();
  }, [userId, navigate]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/order/user/${userId}`
      );
      if (response.data.status === "success") {
        setOrders(response.data.orders);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "placed":
        return "#3498db";
      case "accepted":
        return "#f39c12";
      case "out-for-delivery":
        return "#9b59b6";
      case "delivered":
        return "#27ae60";
      case "cancelled":
        return "#e74c3c";
      default:
        return "#95a5a6";
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case "Paid":
        return "#27ae60";
      case "Pending":
        return "#f39c12";
      case "Failed":
        return "#e74c3c";
      default:
        return "#95a5a6";
    }
  };

  if (loading) {
    return (
      <div className="orders-container">
        <div className="loading">Loading your orders...</div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="empty-orders">
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders</p>
          <button onClick={() => navigate("/home")} className="continue-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <div className="orders-header">
        <h1>My Orders</h1>
        <button onClick={() => navigate("/home")} className="continue-btn">
          Continue Shopping
        </button>
      </div>

      <div className="orders-content">
        <div className="orders-list">
          {orders.map((order) => (
            <div
              key={order._id}
              className={`order-card ${selectedOrder?._id === order._id ? "active" : ""}`}
              onClick={() => setSelectedOrder(order)}
            >
              <div className="order-header">
                <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                <span
                  className="order-status"
                  style={{ backgroundColor: getStatusColor(order.status) }}
                >
                  {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                </span>
              </div>

              <div className="order-info">
                <div className="info-row">
                  <span className="label">Date:</span>
                  <span className="value">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="info-row">
                  <span className="label">Items:</span>
                  <span className="value">{order.items.length} item(s)</span>
                </div>
                <div className="info-row">
                  <span className="label">Total:</span>
                  <span className="value">₹{order.total.toLocaleString()}</span>
                </div>
                <div className="info-row">
                  <span className="label">Payment:</span>
                  <span
                    className="payment-status"
                    style={{
                      backgroundColor: getPaymentStatusColor(
                        order.paymentStatus || "Pending"
                      ),
                    }}
                  >
                    {order.paymentStatus || "Pending"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedOrder && (
          <div className="order-details">
            <h2>Order Details</h2>

            <div className="details-section">
              <h3>Order Information</h3>
              <div className="detail-row">
                <span>Order ID:</span>
                <span className="value">
                  {selectedOrder._id.slice(-8).toUpperCase()}
                </span>
              </div>
              <div className="detail-row">
                <span>Order Date:</span>
                <span className="value">
                  {new Date(selectedOrder.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="detail-row">
                <span>Status:</span>
                <span
                  className="status-badge"
                  style={{
                    backgroundColor: getStatusColor(selectedOrder.status),
                  }}
                >
                  {selectedOrder.status?.charAt(0).toUpperCase() +
                    selectedOrder.status?.slice(1)}
                </span>
              </div>
              <div className="detail-row">
                <span>Payment Method:</span>
                <span className="value">{selectedOrder.paymentMethod}</span>
              </div>
              <div className="detail-row">
                <span>Payment Status:</span>
                <span
                  className="status-badge"
                  style={{
                    backgroundColor: getPaymentStatusColor(
                      selectedOrder.paymentStatus || "Pending"
                    ),
                  }}
                >
                  {selectedOrder.paymentStatus || "Pending"}
                </span>
              </div>
            </div>

            <div className="details-section">
              <h3>Items Ordered</h3>
              <div className="items-list">
                {selectedOrder.items.map((item) => (
                  <div key={item._id} className="item-detail">
                    <div className="item-name">
                      {item.product?.name || "Product"}
                    </div>
                    <div className="item-info-row">
                      <span>
                        ₹{item.price} x {item.quantity}
                      </span>
                      <span className="item-total">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="details-section">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{selectedOrder.total.toLocaleString()}</span>
              </div>
              <div className="summary-row highlight">
                <span>Total Amount:</span>
                <span>₹{selectedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="action-buttons">
              {selectedOrder.paymentStatus === "Pending" &&
                selectedOrder.paymentMethod === "online" && (
                  <button
                    className="pay-btn"
                    onClick={() => navigate(`/payment/${selectedOrder._id}`)}
                  >
                    Complete Payment
                  </button>
                )}
              <button
                className="close-btn"
                onClick={() => setSelectedOrder(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;

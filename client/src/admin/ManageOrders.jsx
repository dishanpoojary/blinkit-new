import "./ManageOrders.css"
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/admin/orders");
      if (res.data.status === "success") {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const onStatusChange = async (id, newStatus) => {
    try {
      const res = await axios.put(`http://localhost:3001/api/admin/orders/${id}`, { status: newStatus });
      if (res.data.status === "success") {
        fetchOrders();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-orders-container">
      <div className="admin-orders-header">
        <h2>Manage Orders</h2>
        <button className="back-btn" onClick={() => navigate(-1)}>
          &larr; Back
        </button>
      </div>

      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Order Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-orders">No orders found</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>
                  <td className="order-id">#{order._id.slice(-6).toUpperCase()}</td>
                  <td>
                    <strong>{order.user?.name || "N/A"}</strong>
                    <br />
                    <span className="customer-email">{order.user?.email || ""}</span>
                  </td>
                  <td className="items-list">
                    {order.items?.map((item, index) => (
                      <div key={index} className="item-row">
                        {item.name || item.product?.name} <strong>x{item.quantity}</strong>
                      </div>
                    ))}
                  </td>
                  <td className="order-total">₹{order.total}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <select
                      className={`status-select ${order.status.replace(" ", "-")}`}
                      value={order.status}
                      onChange={(e) => onStatusChange(order._id, e.target.value)}
                    >
                      <option value="order placed">Order Placed</option>
                      <option value="order confirmed">Order Confirmed</option>
                      <option value="packing">Packing</option>
                      <option value="dispatched">Dispatched</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageOrders;
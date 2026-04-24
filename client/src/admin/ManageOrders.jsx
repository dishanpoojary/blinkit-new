import "./ManageOrders.css"
import { useState } from "react";

function ManageOrder() {

  return (
    <div className="admin-orders">
      <h2>Manage Orders</h2>

      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="8">No orders found</td>
            </tr>
          ) : (
            orders.map((order) =>
              order.items?.map((item, index) => (
                <tr key={`${order._id}-${index}`}>
                  <td>{order._id}</td>
                  <td>{item.name}</td>
                  <td>₹{item.price}</td>
                  <td>{item.quantity}</td>
                  <td>
                    {new Date(order.date).toLocaleDateString()}
                  </td>
                  <td>₹{order.total}</td>
                  <td>{order.status}</td>

                  <td>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        onStatusChange?.(
                          order._id,
                          e.target.value
                        )
                      }
                    >
                      <option value="placed">Placed</option>
                      <option value="accepted">Accepted</option>
                      <option value="preparing">Preparing</option>
                      <option value="out-for-delivery">
                        Out for Delivery
                      </option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOrders;
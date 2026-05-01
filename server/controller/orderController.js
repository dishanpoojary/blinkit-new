const Order = require("../models/orderModels");
const User = require("../models/User");
const { sendEmail } = require("../utils/emailService");

// Place order from cart items sent from frontend
const placeOrder = async (req, res) => {
  try {
    const { userId, items, total, paymentMethod } = req.body;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({
        status: "error",
        message: "userId and items required",
      });
    }

    // Create order with items from frontend
    const order = new Order({
      user: userId,
      items: items.map((item) => ({
        product: item._id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total: total,
      paymentMethod: paymentMethod || "COD",
      status: "order placed",
    });

    await order.save();

    const user = await User.findById(userId);
    if (user && user.email) {
      await sendEmail({
        to: user.email,
        subject: "Order Placed Successfully - Blinkit",
        html: `<h2>Thank you for your order, ${user.name}!</h2><p>Your order (ID: ${order._id}) has been placed successfully. Total amount: ₹${total}.</p><p>We will notify you when the status is updated.</p>`
      });
    }

    res.json({
      status: "success",
      message: "Order placed successfully",
      orderId: order._id,
      order,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Get user orders
const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ user: userId })
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.json({
      status: "success",
      orders,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Get order details
const getOrderDetails = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId).populate("items.product");

    if (!order) {
      return res.status(404).json({
        status: "error",
        message: "Order not found",
      });
    }

    res.json({
      status: "success",
      order,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

module.exports = { placeOrder, getUserOrders, getOrderDetails };

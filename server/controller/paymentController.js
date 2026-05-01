const Stripe = require("stripe");
const Order = require("../models/orderModels");
const User = require("../models/User");
const { sendEmail } = require("../utils/emailService");
require("dotenv").config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create Payment Intent
const createPaymentIntent = async (req, res) => {
  try {
    const { amount, orderId } = req.body;

    if (!amount || !orderId) {
      return res.status(400).json({
        status: "error",
        message: "amount and orderId are required",
      });
    }

    if (amount < 40) {
      return res.status(400).json({
        status: "error",
        message: "Online payment requires a minimum order amount of ₹40.",
      });
    }

    // Amount in paise (smallest unit for INR)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to paise
      currency: "inr",
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        orderId: orderId,
      },
    });

    // Update order with payment intent ID
    await Order.findByIdAndUpdate(orderId, {
      paymentIntentId: paymentIntent.id,
    });

    res.json({
      status: "success",
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

// Confirm Payment
const confirmPayment = async (req, res) => {
  try {
    const { orderId, paymentIntentId } = req.body;

    if (!orderId || !paymentIntentId) {
      return res.status(400).json({
        status: "error",
        message: "orderId and paymentIntentId are required",
      });
    }

    // Get payment intent from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status === "succeeded") {
      // Update order status
      const order = await Order.findByIdAndUpdate(
        orderId,
        {
          paymentStatus: "Paid",
          status: "order confirmed",
          paymentIntentId: paymentIntentId,
        },
        { new: true }
      ).populate("items.product").populate("user", "name email");

      if (order.user && order.user.email) {
        await sendEmail({
          to: order.user.email,
          subject: "Payment Successful & Order Confirmed - Blinkit",
          html: `<h2>Hello, ${order.user.name || "Customer"}!</h2><p>Your payment for order (ID: ${order._id}) was successful. Your order is now <strong>confirmed</strong>.</p><p>Thank you for shopping with us!</p>`
        });
      }

      res.json({
        status: "success",
        message: "Payment successful",
        order,
      });
    } else {
      // Update order status to failed
      await Order.findByIdAndUpdate(orderId, {
        paymentStatus: "Failed",
      });

      res.status(400).json({
        status: "error",
        message: "Payment was not successful",
        paymentStatus: paymentIntent.status,
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = { createPaymentIntent, confirmPayment };

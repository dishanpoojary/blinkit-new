const mongoose = require("mongoose")
const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true      
  },

  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Products",
        required: true
      },
      name: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true }
    }
  ],

  total: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["COD", "online"], default: "COD" },
  paymentStatus: { type: String, enum: ["Pending", "Paid", "Failed"], default: "Pending" },
  paymentIntentId: { type: String, default: null },
  status: { type: String, enum: ["order placed", "order confirmed", "packing", "dispatched", "delivered"], default: "order placed" }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
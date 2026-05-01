const express = require("express");
const {
  placeOrder,
  getUserOrders,
  getOrderDetails,
} = require("../controller/orderController");

const router = express.Router();

router.post("/place", placeOrder);
router.get("/user/:userId", getUserOrders);
router.get("/details/:orderId", getOrderDetails);

module.exports = router;

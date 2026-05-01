const express = require("express");
const { createPaymentIntent, confirmPayment } = require("../controller/paymentController");

const paymentRouter = express.Router();

paymentRouter.post("/create-payment-intent", createPaymentIntent);
paymentRouter.post("/confirm-payment", confirmPayment);

module.exports = paymentRouter;

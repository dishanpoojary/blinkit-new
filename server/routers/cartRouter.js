const express = require("express");
const {
  addToCart,
  getCart,
} = require("../controller/cartController");

const router = express.Router();

router.post("/add", addToCart);
router.get("/get/:userId", getCart);

module.exports = router;

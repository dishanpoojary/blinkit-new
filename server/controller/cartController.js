const Cart = require("../models/cart");
const Product = require("../models/productModels");


const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId) {
      return res
        .status(400)
        .json({ status: "error", message: "userId and productId required" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res
        .status(404)
        .json({ status: "error", message: "Product not found" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      
      cart = new Cart({
        userId,
        items: [
          {
            productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity || 1,
          },
        ],
      });
    } else {
      
      const existingItem = cart.items.find(
        (item) => item.productId.toString() === productId
      );

      if (existingItem) {
        
        existingItem.quantity += quantity || 1;
      } else {
        
        cart.items.push({
          productId,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: quantity || 1,
        });
      }
    }

    await cart.save();
    res.json({
      status: "success",
      message: "Product added to cart",
      cart,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};


const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId }).populate(
      "items.productId"
    );

    if (!cart) {
      return res.json({
        status: "success",
        cart: { userId, items: [] },
      });
    }

    res.json({
      status: "success",
      cart,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};


const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res
        .status(404)
        .json({ status: "error", message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();

    res.json({
      status: "success",
      message: "Product removed from cart",
      cart,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};


const updateCartQuantity = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || quantity < 1) {
      return res
        .status(400)
        .json({ status: "error", message: "Invalid parameters" });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res
        .status(404)
        .json({ status: "error", message: "Cart not found" });
    }

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (!item) {
      return res
        .status(404)
        .json({ status: "error", message: "Item not in cart" });
    }

    item.quantity = quantity;
    await cart.save();

    res.json({
      status: "success",
      message: "Cart updated",
      cart,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const { userId } = req.body;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res
        .status(404)
        .json({ status: "error", message: "Cart not found" });
    }

    cart.items = [];
    await cart.save();

    res.json({
      status: "success",
      message: "Cart cleared",
      cart,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

module.exports = {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
};

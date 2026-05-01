const mongoose = require("mongoose");
const Product = require("../models/productModels");
const Order = require("../models/orderModels");
const User = require("../models/User");
const { sendEmail } = require("../utils/emailService");
const addProduct = async (req, res) => {
  const { name, price, category, description } = req.body;
  const image = req.file ? (req.file.path.startsWith('http') ? req.file.path : `http://localhost:3001/uploads/${req.file.filename}`) : req.body.image;

  if (!name || !price || !category || !description) {
    return res.json("please fill all thefields");
  }
  try{
    const product=new Product({name,price,category,description,image})
    await product.save();
    res.json({
      status:"success",
      message:"product added successfully",
      product:product
    })
  }catch(error){
    res.json({
      status:"error",
      message:"something went wrong"
    })
  }
}

const getProducts = async (req, res) => {
  try{
    const { search } = req.query;
    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { category: { $regex: search, $options: "i" } }
        ]
      };
    }
    const products = await Product.find(query);
    res.json({
      status:"success",
      products:products
    })
  }catch(error){
    res.json({
      status:"error",
      message:"something went wrong"
    })
  }
}

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, category, description} = req.body;
  
  let updateData = { name, price, category, description };
  if (req.file) {
    updateData.image = req.file.path.startsWith('http') ? req.file.path : `http://localhost:3001/uploads/${req.file.filename}`;
  } else if (req.body.image) {
    updateData.image = req.body.image;
  }

  try {
    const product = await Product.findByIdAndUpdate(id, updateData, { new: true });
    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found"
      });
    }
    res.json({
      status: "success",
      message: "Product updated successfully",
      product: product
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Something went wrong"
    });
  }
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;  

  try {
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found"
      });
    }
    res.json({
      status: "success",
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Something went wrong"
    });
  }
};

const getProductById = async (req, res) => {
  const { id } = req.params;  
  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({     
        status: "error",
        message: "Product not found"
      });
    }
    res.json({
      status: "success",
      product: product
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Something went wrong"
    });
  }
};

const createOrder = async (req, res) => {
  const { product, price, quantity } = req.body;

  try {
    const total = price * quantity;
    const order = new Order({ product, price, quantity, total });
    await order.save();
    res.json({
      status: "success",
      message: "Order created successfully",
      order: order
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Something went wrong"
    });
  }
};  

const getUserOrders = async (req, res) => {
  const { userId } = req.params;

  try {
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.json({
      status: "success",
      orders: orders,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error fetching orders",
    });
  }
};


// GET ALL ORDERS
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });

    res.json({
      status: "success",
      orders: orders,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error fetching orders",
    });
  }
};

// UPDATE ORDER STATUS
const updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate("user", "name email");

    if (!order) {
      return res.status(404).json({
        status: "error",
        message: "Order not found",
      });
    }

    if (order.user && order.user.email) {
      await sendEmail({
        to: order.user.email,
        subject: `Order Status Updated: ${status} - Blinkit`,
        html: `<h2>Hello, ${order.user.name || "Customer"}!</h2><p>Your order (ID: ${order._id}) status has been updated to: <strong>${status}</strong>.</p><p>Thank you for shopping with us!</p>`
      });
    }

    res.json({
      status: "success",
      message: "Order status updated",
      order: order,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Something went wrong",
    });
  }
};


module.exports={addProduct, getProducts,getProductById,updateProduct, deleteProduct,createOrder,getUserOrders,getOrders, updateOrderStatus};
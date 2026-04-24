const express = require("express");
const adminRouter = express.Router();

const { addProduct, getProducts, getProductById, updateProduct, deleteProduct,getOrders,updateOrderStatus } = require("../controller/adminController");

const { upload } = require("../utils/cloudinary");

//admin routes

adminRouter.post("/product", upload.single("image"), addProduct);
adminRouter.get("/products", getProducts);
adminRouter.get("/products/:id", getProductById);
adminRouter.put("/products/:id", upload.single("image"), updateProduct);
adminRouter.delete("/product/:id", deleteProduct);
adminRouter.get("/orders", getOrders);
adminRouter.put("/orders/:id", updateOrderStatus);
module.exports = adminRouter;
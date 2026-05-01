require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const router = require("./routers/userRouter");
const adminRouter = require("./routers/adminRouter");
const orderRouter = require("./routers/orderRouter");
const paymentRouter = require("./routers/paymentRouter");

const username = encodeURIComponent("24ca0033dishan_db_user");
const password = encodeURIComponent("PHezeEvd062BdytH");

const app = express();
app.use(express.json());
app.use(cors());
const path = require("path");
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const fallbackMongoUrl = `mongodb://${username}:${password}@ac-fpk4rgg-shard-00-00.t5k4iid.mongodb.net:27017,ac-fpk4rgg-shard-00-01.t5k4iid.mongodb.net:27017,ac-fpk4rgg-shard-00-02.t5k4iid.mongodb.net:27017/blinkit-db?ssl=true&replicaSet=atlas-ef0c30-shard-0&authSource=admin&appName=Cluster0`;
const envMongoUrl = process.env.MONGO_URL;
const mongoUrl = envMongoUrl && !envMongoUrl.includes("<db_password>") ? envMongoUrl : fallbackMongoUrl;

mongoose.connect(mongoUrl)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("Connection error:", error);
  });

app.use("/api/user",router); // http://localhost:3001/api/user/login 

//admin routes
app.use("/api/admin", adminRouter); // http://localhost:3001/api/admin/product/orders

// order routes
app.use("/api/order", orderRouter); // http://localhost:3001/api/order/place

// payment routes
app.use("/api/payment", paymentRouter); // http://localhost:3001/api/payment/create-payment-intent

// Root route for API info
app.get("/", (req, res) => {
  res.json({
    message: "Blinkit Clone API Server",
    status: "running",
    version: "1.0.0",
    endpoints: {
      user: "/api/user",
      admin: "/api/admin", 
      order: "/api/order",
      payment: "/api/payment"
    }
  });
});

app.listen(process.env.PORT || 3001, () => {
  console.log("server is running");
});

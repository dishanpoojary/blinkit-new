import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Orders from "./pages/Orders";
import Search from "./pages/Search";

// Admin (matching your folder)
import Dashboard from "./admin/Dashboard";
import AdminLogin from "./admin/AdminLogin";
import AddProduct from "./admin/AddProduct";
import ManageUser from "./admin/ManageUsers";
import ViewProduct from "./admin/ViewProduct";
import ManageOrders from "./admin/ManageOrders";
function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment/:orderId" element={<Payment />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/search" element={<Search />} />
          

    
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/addproduct" element={<AddProduct />} />
          <Route path="/manageusers" element={<ManageUser />} />
          <Route path="/viewproduct" element={<ViewProduct />} />
          <Route path="/manageorder" element={<ManageOrders />} />

        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
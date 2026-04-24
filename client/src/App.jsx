import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
// import Search from "./components/search/Search";

// Admin (matching your folder)
import Dashboard from "./admin/Dashboard";
import AdminLogin from "./admin/AdminLogin";
import AddProduct from "./admin/AddProduct";
import ManageUser from "./admin/ManageUsers";
import ViewProduct from "./admin/ViewProduct";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/search" element={<Search />} /> */}
        

  
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/manageusers" element={<ManageUser />} />
        <Route path="/viewproduct" element={<ViewProduct />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
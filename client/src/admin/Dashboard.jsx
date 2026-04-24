import react from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  return (
    <div className="dashboard-container">
      <h1>Welcome to the Admin Dashboard</h1>
      <div className="dashboard-content">
        <button title="Add Product" onClick={() => navigate("/AddProduct")}>
          Add Product
        </button>
         <button title="View Product" onClick={() => navigate("/ViewProduct")}>
          View Product
        </button>
        <button title="Manage Order " onClick={() => navigate("/ManageOrder")}>
          Manage Orders
        </button>
        <button title="Manage Users" onClick={() => navigate("/ManageUsers")}>
          Manage Users
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
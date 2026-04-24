import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ViewProduct.css";
import axios from "axios";

function ViewProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get("http://localhost:3001/api/admin/products");
        setProducts(res.data.products || []);

        if (res) {
          console.log("Fetched products:", res.data);

          alert("Products loaded successfully");
        }
      } catch (err) {
        console.error(err);
        setError("Unable to fetch products.");
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  if (loading) {
    return (
      <div className="view-product-container">
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-product-container">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="view-product-container">
        <p>No products found. Try adding one first.</p>
      </div>
    );
  }

  const handleEdit = (product) => {
    navigate("/AddProduct", { state: { product } });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      setDeletingId(id);
      const res = await fetch(`http://localhost:3001/api/admin/product/${id}`, {  method: "DELETE",});
      if (!res.ok) {
        let message = "Failed to delete";
        try {
          const data = await res.json();
          message = data.error || message;
        } catch {}
        throw new Error(message);
      }
      setProducts((prev) => prev.filter((p) => (p._id || p.id) !== id));
    } catch (err) {
      console.error(err);
      alert(err.message || "Could not delete product");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="view-product-container">
      <h2>View Products</h2>
      <button className="add-product-btn" onClick={() => navigate("/admin")}>
        back
      </button>
      <table className="simple-table viewproduct-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const id = product._id || product.id;
            const busy = deletingId === id;
            const imageSrc =
              product.imageUrl && product.imageUrl.startsWith("/uploads")
                ? `http://localhost:3001${product.imageUrl}`
                : product.imageUrl || "";
            return (
              <tr key={id}>
                {/* <td>
                  {imageSrc ? (
                    <img src={imageSrc} alt={product.name} className="viewproduct-thumb" />
                  ) : (
                    <span className="no-image">No Image</span>
                  )}
                </td> */}
                <td>{product.name}</td>
                <td>₹ {product.price}</td>
                <td>{product.category}</td>
                <td className="viewproduct-description">
                  {product.description}
                </td>
                <td>
                  <button
                    className="viewproduct-edit-btn"
                    onClick={() => handleEdit(product)}
                    disabled={busy}
                  >
                    Edit
                  </button>
                  <button
                    className="viewproduct-delete-btn"
                    onClick={() => handleDelete(id)}
                    disabled={busy}
                  >
                    {busy ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ViewProduct;

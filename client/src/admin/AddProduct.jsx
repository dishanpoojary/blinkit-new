import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddProduct.css";

function AddProduct() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        price: product.price || "",
        category: product.category || "",
        description: product.description || "",
      });
      if (product.image) {
        setImagePreview(product.image);
      }
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("price", formData.price);
      data.append("category", formData.category);
      data.append("description", formData.description);
      
      if (imageFile) {
        data.append("image", imageFile);
      } else if (product && product.image) {
        data.append("image", product.image);
      }

      const axiosConfig = {
        headers: { "Content-Type": "multipart/form-data" }
      };

      if (product) {
        await axios.put(
          `http://localhost:3001/api/admin/products/${product._id}`,
          data,
          axiosConfig
        );
        alert("Product updated successfully");
      } else {
        await axios.post("http://localhost:3001/api/admin/product", data, axiosConfig);
        alert("Product added successfully");
      }
      navigate("/viewproduct");
    } catch (err) {
      console.error(err.message);
      alert("Something went wrong");
    }
  };

  return (
    <div className="add-product-page">
      <div className="add-product-container">
        <button className="back-btn" onClick={() => navigate("/admin/dashboard")}>
          Back
        </button>
        <h2>{product ? "Edit Product" : "Add Product"}</h2>
        <form className="add-product-form" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label htmlFor="image">Product Image</label>
            {imagePreview && (
              <div style={{ marginBottom: "10px" }}>
                <img src={imagePreview} alt="Preview" style={{ maxWidth: "150px", borderRadius: "8px" }} />
              </div>
            )}
            <input
              id="image"
              type="file"
              name="image"
              accept="image/*"
              onChange={handleFileChange}
              required={!product && !imagePreview} // Require image only on creation if not already present
            />
          </div>

          <div className="form-group">
            <label htmlFor="name">Product Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter product name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price</label>
            <input
              id="price"
              type="number"
              name="price"
              placeholder="Enter price"
              required
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="Vegetables & Fruits">Vegetables & Fruits</option>
              <option value="Cold Drinks & Juices">Cold Drinks & Juices</option>
              <option value="Bakery & Biscuits">Bakery & Biscuits</option>
              <option value="Pet Care">Pet Care</option>
              <option value="Dry Fruits, Masala & Oil">Dry Fruits, Masala & Oil</option>
              <option value="Paan Corner">Paan Corner</option>
              <option value="Pharma & Wellness">Pharma & Wellness</option>
              <option value="Personal Care">Personal Care</option>
              <option value="Magazines">Magazines</option>
              <option value="Electronics & Electricals">Electronics & Electricals</option>
              <option value="Toys & Games">Toys & Games</option>
              <option value="Rakhi Gifts">Rakhi Gifts</option>
              <option value="Dairy & Breakfast">Dairy & Breakfast</option>
              <option value="Instant & Frozen Food">Instant & Frozen Food</option>
              <option value="Sweet Tooth">Sweet Tooth</option>
              <option value="Sauces & Spreads">Sauces & Spreads</option>
              <option value="Organic & Premium">Organic & Premium</option>
              <option value="Cleaning Essentials">Cleaning Essentials</option>
              <option value="Snacks & Munchies">Snacks & Munchies</option>
              <option value="Kitchen & Dining">Kitchen & Dining</option>
              <option value="Stationery Needs">Stationery Needs</option>
              <option value="Print Store">Print Store</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter product description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-submit">
            {product ? "Update" : "Add"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;

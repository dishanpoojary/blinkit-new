import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

// Home Components
import Banners from "../components/banner/Banners";
import CategoryGrid from "../components/categorygrid/CategoryGrid";
import ProductShelf from "../components/productshelf/ProductShelf";

// Mock Data
import { categories } from "../utils/mockData";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:3001/api/admin/products");
        if (response.data?.status === "success") {
          setProducts(response.data.products);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Group products by category dynamically to power the shelves
  const productsByCategory = products.reduce((acc, product) => {
    let category = product.category || "Other Products";
    // Merge variations of dairy categories
    if (category === "Dairy & Breakfast" || category.includes("Dairy")) {
      category = "Dairy, Bread & Eggs";
    }
    
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {});

  return (
    <>
      <Header />

      <main style={{ minHeight: "80vh", backgroundColor: "var(--bg-color)" }}>
        <Banners />
        <CategoryGrid categories={categories} />
        
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px" }}>Loading products...</div>
        ) : (
          <>
            {Object.entries(productsByCategory).map(([category, items]) => (
              <ProductShelf key={category} title={category} products={items} />
            ))}
            
            {/* If there are generic products added but they don't match the specific shelves above, create a catch-all shelf temporarily (or just rely on the above) */}
            {products.length === 0 && (
               <div style={{ textAlign: "center", padding: "40px", color: "var(--text-secondary)" }}>
                  No products in the database yet. Use the Admin panel to add some!
               </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </>
  );
};

export default Home;

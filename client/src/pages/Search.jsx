import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import Header from "../components/header/Header";
import ProductCard from "../components/productcard/ProductCard";
import "./Search.css";

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query) {
        setProducts([]);
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:3001/api/admin/products?search=${encodeURIComponent(query)}`);
        if (res.data.status === "success") {
          setProducts(res.data.products);
        }
      } catch (err) {
        console.error("Error fetching search results:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <>
      <Header />
      <div className="search-page container-max">
        {loading ? (
          <div className="loading-search">Searching for "{query}"...</div>
        ) : (
          <>
            <h2 className="search-results-title">
              {products.length > 0 
                ? `Search Results for "${query}"` 
                : `No results found for "${query}"`}
            </h2>
            
            {products.length > 0 ? (
              <div className="search-results-grid">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <h2>We couldn't find what you're looking for</h2>
                <p>Try searching for a different keyword or category.</p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Search;

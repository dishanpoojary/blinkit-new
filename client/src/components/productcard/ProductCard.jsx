import React, { useContext, useState } from 'react';
import { CartContext } from '../../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!product._id) {
      alert("Product not found");
      return;
    }

    setAdding(true);
    const result = await addToCart(product, 1);
    
    if (result.success) {
      alert(result.message);
    } else {
      alert(result.message);
    }

    setAdding(false);
  };

  return (
    <div className="product-card">
      <div className="product-img-wrapper">
        <img src={product.image} alt={product.name} className="product-img" />
        <div className="product-time-badge">
          <span className="timer-icon">⏱</span> {product.time || "10 MINS"}
        </div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name text-truncate-2">{product.name}</h3>
        <p className="product-qty">{product.qty || product.description || "1 pack"}</p>
        
        <div className="product-price-row">
          <div className="pricing">
            <span className="current-price">₹{product.price}</span>
            {product.oldPrice && <span className="old-price">₹{product.oldPrice}</span>}
          </div>
          <button 
            className="add-btn" 
            onClick={handleAddToCart}
            disabled={adding}
          >
            {adding ? "Adding..." : "ADD"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

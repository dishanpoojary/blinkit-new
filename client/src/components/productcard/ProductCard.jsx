import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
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
          <button className="add-btn">ADD</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

import React from 'react';
import ProductCard from '../productcard/ProductCard';
import './ProductShelf.css';

const ProductShelf = ({ title, products }) => {
  return (
    <div className="shelf-container container-max">
      <div className="shelf-header">
        <h2 className="shelf-title">{title}</h2>
        <button className="shelf-see-all">see all</button>
      </div>
      <div className="shelf-products">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductShelf;

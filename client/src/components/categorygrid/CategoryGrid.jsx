import React from 'react';
import './CategoryGrid.css';

const CategoryGrid = ({ categories }) => {
  return (
    <div className="category-container container-max">
      <div className="category-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="category-item">
            <div className="category-img-wrapper">
              <img src={cat.image} alt={cat.name} className="category-img" />
            </div>
            <p className="category-name">{cat.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;

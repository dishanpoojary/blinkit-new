import React from 'react';
import './Banners.css';

const Banners = () => {
  return (
    <div className="banners-container container-max">
      {/* Main Banner */}
      <div className="main-banner">
        <img 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200&h=300" 
          alt="Stock up on daily essentials" 
          className="banner-img"
        />
        <div className="main-banner-content">
          <h1>Stock up on daily essentials</h1>
          <p>Get farm-fresh goodness & a range of exotic<br/>fruits, vegetables, eggs & more</p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
      </div>

      {/* Sub Banners */}
      <div className="sub-banners">
        <div className="sub-banner">
          <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400&h=200" alt="Pharmacy" />
          <div className="sub-banner-overlay pharmacy">
            <h3>Pharmacy at<br/>your doorstep!</h3>
            <p>Cough syrups, pain<br/>relief sprays & more</p>
            <button>Order Now</button>
          </div>
        </div>
        <div className="sub-banner">
          <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400&h=200" alt="Pet care" />
          <div className="sub-banner-overlay pet">
            <h3>Pet care supplies<br/>at your door</h3>
            <p>Food, treats, toys & more</p>
            <button>Order Now</button>
          </div>
        </div>
        <div className="sub-banner">
          <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=400&h=200" alt="Baby care" />
          <div className="sub-banner-overlay baby">
            <h3>No time for<br/>a diaper run?</h3>
            <p>Get baby care essentials</p>
            <button>Order Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banners;

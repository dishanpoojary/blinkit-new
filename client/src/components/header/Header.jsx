import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingCart } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="header-container">
      <div className="header-main container-max">
        {/* Logo */}
        <div className="header-logo">
          <span style={{color: '#f8cb46', fontSize: '28px', fontWeight: '900', letterSpacing: '-1px'}}>blink<span style={{color: '#0c831f'}}>it</span></span>
        </div>

        {/* Location Info */}
        <div className="header-location">
          <p className="location-title">Delivery in 15 minutes</p>
          <p className="location-desc">Virtual City, Example address ... <span className="arrow-down">▼</span></p>
        </div>

        {/* Search Bar */}
        <div className="header-search">
          <div className="search-wrapper">
            <FiSearch className="search-icon" />
            <input type="text" placeholder="Search 'milk', 'bread' or more" className="search-input" />
          </div>
        </div>

        {/* Right Section */}
        <div className="header-right">
          <div className="header-login">
            <button className="login-btn" onClick={() => navigate('/login')}>Login</button>
          </div>
          <div className="header-cart">
            <button className="cart-btn">
              <FiShoppingCart className="cart-icon" />
              <div className="cart-text"><span>My Cart</span></div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
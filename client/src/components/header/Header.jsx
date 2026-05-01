import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingCart } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/search?q=${searchQuery.trim()}`);
    }
  };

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
            <input 
              type="text" 
              placeholder="Search 'milk', 'bread' or more" 
              className="search-input" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="header-right">
          <div 
            className="header-login" 
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
            style={{ position: 'relative' }}
          >
            {localStorage.getItem('userToken') ? (
              <>
                <button className="login-btn">My Account</button>
                {isDropdownOpen && (
                  <div className="account-dropdown">
                    <div className="dropdown-header">
                      <strong>My Account</strong>
                      <span>{localStorage.getItem('userEmail') || "User"}</span>
                    </div>
                    <div className="dropdown-menu">
                      <div className="dropdown-item" onClick={() => { setIsDropdownOpen(false); navigate('/orders'); }}>My Orders</div>
                      <div className="dropdown-item" onClick={() => { setIsDropdownOpen(false); navigate('/addresses'); }}>Saved Addresses</div>
                      <div className="dropdown-item" onClick={() => { setIsDropdownOpen(false); localStorage.clear(); navigate('/login'); }}>Log Out</div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <button className="login-btn" onClick={() => navigate('/login')}>Login</button>
            )}
          </div>
          <div className="header-cart">
            <button className="cart-btn" onClick={() => navigate('/cart')}>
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
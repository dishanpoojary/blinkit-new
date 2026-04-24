import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container-max">
        <div className="footer-top">
          <div className="footer-column">
            <h4>Useful Links</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Lead</a></li>
              <li><a href="#">Value</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Categories <span className="see-all">see all</span></h4>
            <div className="categories-grid">
              <ul>
                <li><a href="#">Vegetables & Fruits</a></li>
                <li><a href="#">Cold Drinks & Juices</a></li>
                <li><a href="#">Bakery & Biscuits</a></li>
                <li><a href="#">Dry Fruits, Masala & Oil</a></li>
                <li><a href="#">Paan Corner</a></li>
              </ul>
              <ul>
                <li><a href="#">Dairy & Breakfast</a></li>
                <li><a href="#">Instant & Frozen Food</a></li>
                <li><a href="#">Sweet Tooth</a></li>
                <li><a href="#">Sauces & Spreads</a></li>
                <li><a href="#">Organic & Premium</a></li>
              </ul>
              <ul>
                <li><a href="#">Munchies</a></li>
                <li><a href="#">Tea, Coffee & Health Drinks</a></li>
                <li><a href="#">Atta, Rice & Dal</a></li>
                <li><a href="#">Chicken, Meat & Fish</a></li>
                <li><a href="#">Baby Care</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© Blink Commerce Private Limited, 2016-2026</p>
          <div className="app-links">
            <span>Download App</span>
            <button className="store-btn">App Store</button>
            <button className="store-btn">Google Play</button>
          </div>
          <div className="social-links">
            <div className="social-icon"><FaFacebookF /></div>
            <div className="social-icon"><FaTwitter /></div>
            <div className="social-icon"><FaInstagram /></div>
            <div className="social-icon"><FaLinkedinIn /></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

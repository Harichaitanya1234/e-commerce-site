import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        
        <div className="brand-list">
          <h3>Our Brands</h3>
          <ul>
            <li>Nike</li>
            <li>Adidas</li>
            <li>Puma</li>
            <li>Reebok</li>
            <li>Converse</li>
          </ul>
        </div>

        <div className="contact-details">
          <h3>Contact Us</h3>
          <p>Email: support@ecommerce.com</p>
          <p>Phone: +91-9876543210</p>
          <p>Address: Hyderabad, India</p>
        </div>

        <div className="social-icons">
          <h3>Follow Us</h3>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
        </div>

      </div>

      <div className="copyright">
        © 2025 Your E-Commerce Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <img
            className="footer-logo-img"
            src={`${process.env.PUBLIC_URL || ''}/logos/LOGO (2).png`}
            alt="GhuroBD logo"
          />
          <p className="footer-slogan">Explore More. Worry Less.</p>
        </div>

        <div className="footer-links">
          <Link to="/about-us" className="footer-link">About Us</Link>
          <Link to="/contact" className="footer-link">Contact Us</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} GhuroBD — All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
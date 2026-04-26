import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-brand">
          <div className="brand-icon">📸</div>
          <div className="brand-name">PhotoShare</div>
          <div className="brand-tagline">Share your moments</div>
        </div>

        {/* Links Grid */}
        <div className="footer-links-grid">
          <div className="footer-section">
            <h4>Platform</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/">Feed</Link></li>
              <li><Link to="/create-post">Create Post</Link></li>
              <li><Link to="/search">Discover</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><Link to="/docs/about">About Us</Link></li>
              <li><Link to="/docs/blog">Blog</Link></li>
              <li><Link to="/docs/jobs">Careers</Link></li>
              <li><Link to="/docs/press">Press</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/docs/help">Help Center</Link></li>
              <li><Link to="/docs/safety">Safety Tips</Link></li>
              <li><Link to="/docs/guidelines">Community Guidelines</Link></li>
              <li><Link to="/docs/api">Developer API</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><Link to="/docs/privacy">Privacy Policy</Link></li>
              <li><Link to="/docs/terms">Terms of Service</Link></li>
              <li><Link to="/docs/cookies">Cookie Policy</Link></li>
              <li><Link to="/docs/copyright">Copyright</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <a href="#" className="social-link" target="_blank" rel="noopener noreferrer">
            <span>📧</span> Email
          </a>
          <a href="#" className="social-link" target="_blank" rel="noopener noreferrer">
            <span>🐦</span> Twitter
          </a>
          <a href="#" className="social-link" target="_blank" rel="noopener noreferrer">
            <span>💻</span> GitHub
          </a>
          <a href="#" className="social-link" target="_blank" rel="noopener noreferrer">
            <span>💼</span> LinkedIn
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="language-selector">
            <select className="language-select" defaultValue="en">
              <option value="en">English (UK)</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>
          <div className="copyright">
            © {currentYear} PhotoShare. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

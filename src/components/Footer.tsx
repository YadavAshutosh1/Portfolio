import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Bottom Bar Only */}
        <div className="footer-bottom-bar">
          <p>© 2026 Ashutosh Yadav. All rights reserved.</p>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/ashutosh-yadav-1668612a1/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={20} />
            </a>
            <a href="https://github.com/yadavashutosh1" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram size={20} />
            </a>
            <a href="mailto:ashutosh.yadav@example.com" aria-label="Email">
              <FiMail size={20} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

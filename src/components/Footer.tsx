import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-container">
        
        {/* CTA Card */}
        <div className="footer-cta-card">
          <div className="availability-pill">
            <span className="pulse-dot"></span>
            Available for new opportunities
          </div>
          
          <h2 className="cta-heading">
            Let's build something<br/>
            <span className="text-gradient">amazing</span> together.
          </h2>
          
          <a href="mailto:ashutosh.yadav@example.com" className="cta-button">
            Start a Conversation
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p>© {new Date().getFullYear()} Ashutosh Yadav. All rights reserved.</p>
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

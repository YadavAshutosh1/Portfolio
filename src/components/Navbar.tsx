import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';
import './Navbar.css';

const Navbar = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      // 20px se zyaada scroll hone par pill mode activate hoga
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.add('theme-transition');
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    window.setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 700);
  };

  const navItems = [
    { name: 'Home', path: '/#home' },
    { name: 'About', path: '/#about' },
    { name: 'Projects', path: '/#projects' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className={`nav-inner ${menuOpen ? 'menu-open' : ''} ${scrolled ? 'scrolled' : ''}`}>
        {/* Logo */}
        <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
          AY<span className="logo-dot">.</span>
        </Link>

        {/* Links */}
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {navItems.map(item => (
            <li className="nav-item" key={item.name}>
              <Magnetic strength={0.25}>
                <a
                  href={item.path}
                  className="nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="nav-text-wrapper">
                    <div className="nav-text-primary">{item.name}</div>
                    <div className="nav-text-hover">{item.name}</div>
                  </span>
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <Magnetic strength={0.3}>
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme">
              <div className="theme-icon-wrapper theme-icon-sun"><Sun size={18} strokeWidth={2} /></div>
              <div className="theme-icon-wrapper theme-icon-moon"><Moon size={18} strokeWidth={2} /></div>
            </button>
          </Magnetic>

          {/* Hamburger */}
          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

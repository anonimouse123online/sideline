// src/components/Navbar.jsx
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom'; // ✅ For SPA navigation
import { Globe, Menu, X } from 'lucide-react'; // ✅ Added X for close icon
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="navbar-wrapper">
      <div className="navbar">
        {/* Logo */}
        <div className="logo-container">
          <Link to="/" className="logo">Sideline</Link>
        </div>

        {/* Desktop Nav Links (hidden on mobile) */}
        <nav className="nav-links">
          <NavLink
            to="/explore"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Explore
          </NavLink>
          <NavLink
            to="/find-work"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Find Work
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            About
          </NavLink>
        </nav>

        {/* Search Bar */}
        <div className="search-container">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search jobs, skills, companies..."
              className="search-input"
            />
          </div>
        </div>

        {/* Right Side: Auth + Menu Toggle */}
        <div className="header-right">
          <button className="icon-btn" aria-label="Change language">
            <Globe size={20} />
          </button>

          {/* Desktop: Show buttons */}
          <Link to="/Login" className="btn-secondary">
            Log in
          </Link>
          <Link to="/Signup" className="btn-primary">
            Sign up
          </Link>

          {/* Mobile: Show menu toggle */}
          <button className="icon-btn menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (Slide-down or Overlay) */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav-links">
            <NavLink
              to="/explore"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={toggleMenu} // Close menu on click
            >
              Explore
            </NavLink>
            <NavLink
              to="/find-work"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={toggleMenu}
            >
              Find Work
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={toggleMenu}
            >
              About
            </NavLink>
            <div className="mobile-auth">
              <Link to="/login" className="btn-secondary" onClick={toggleMenu}>
                Log in
              </Link>
              <Link to="/signup" className="btn-primary" onClick={toggleMenu}>
                Sign up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
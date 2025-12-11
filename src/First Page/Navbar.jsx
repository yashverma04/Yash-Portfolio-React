import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
// 1. Image import is correct
import imglogo from '../assets/Logo Yash.png'; 
import '../Style/Navbar.css';

// 🎯 FIX 1: Use the standard default export structure
const Navbar = () => { 
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Tools', href: '#tools' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">

            {/* Logo - Updated to Image */}
            {/* 🎯 FIX 2: Removed the duplicate/nested <a> tag */}
            <a href="#" className="logo"> 
              <img
                src={imglogo}
                alt="Brand Logo"
                className="logo-image"
              />
            </a>

            {/* Desktop Menu */}
            <div className="desktop-menu">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="nav-link">
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="mobile-link"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};

// 🎯 FIX 1: Export the component
export default Navbar;
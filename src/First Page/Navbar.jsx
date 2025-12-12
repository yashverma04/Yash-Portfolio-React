import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom'; 
import imglogo from '../assets/Logo Yash.png'; 
import '../Style/Navbar.css';

const Navbar = () => { 
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); 

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // ✅ Scroll to Top Function
  const handleScrollToTop = () => {
    window.scrollTo(0, 0); // Yeh page ko turant upar bhej dega
    setIsOpen(false); // Mobile menu bhi band kar dega
  };

  const isHomePage = location.pathname === '/';

  const navLinks = isHomePage 
    ? [
        { name: 'About', href: '#about', type: 'scroll' },
        { name: 'Tools', href: '#tools', type: 'scroll' },
        { name: 'Projects', href: '#projects', type: 'scroll' },
        { name: 'Contact', href: '#contact', type: 'scroll' },
      ]
    : [
        { name: 'Home', href: '/', type: 'route' } 
      ];

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">

            {/* Logo Click karne par bhi top par jaana chahiye */}
            <Link to="/" className="logo" onClick={handleScrollToTop}> 
              <img
                src={imglogo}
                alt="Brand Logo"
                className="logo-image"
              />
            </Link>

            {/* Desktop Menu */}
            <div className="desktop-menu">
              {navLinks.map((link) => (
                link.type === 'route' ? (
                  // ✅ FIX 1: Desktop Menu me onClick add kiya
                  <Link 
                    key={link.name} 
                    to={link.href} 
                    className="nav-link"
                    onClick={() => window.scrollTo(0, 0)} // Click karte hi top par
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a key={link.name} href={link.href} className="nav-link">
                    {link.name}
                  </a>
                )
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
            link.type === 'route' ? (
              // ✅ FIX 2: Mobile Menu me bhi function call kiya
              <Link
                key={link.name}
                to={link.href}
                className="mobile-link"
                onClick={handleScrollToTop} 
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="mobile-link"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            )
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
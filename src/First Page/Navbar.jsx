import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import imglogo from '../assets/Logo Yash.png';
import '../Style/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Scroll to Top Function
  const handleScrollToTop = () => {
    window.scrollTo(0, 0);
    setIsOpen(false);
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
      <nav className="navbar" ref={menuRef}>
        <div className="container">
          <div className="nav-content">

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
                  <Link
                    key={link.name}
                    to={link.href}
                    className="nav-link"
                    onClick={() => window.scrollTo(0, 0)}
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
          {navLinks.map((link, index) => (
            link.type === 'route' ? (
              <Link
                key={link.name}
                to={link.href}
                className="mobile-link"
                onClick={handleScrollToTop}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="mobile-link"
                onClick={() => setIsOpen(false)}
                style={{ animationDelay: `${index * 0.1}s` }}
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
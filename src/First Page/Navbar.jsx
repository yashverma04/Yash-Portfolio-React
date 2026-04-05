import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import imglogo from '../assets/Logo Yash.png';
import '../Style/Navbar.css';
import { useLoader } from '../Context/LoaderContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const menuRef = useRef(null);
    const navigate = useNavigate();
    const { triggerLoading } = useLoader();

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

    // Scroll to Top Function (Modified to use Loader if navigating)
    const handleScrollToTop = (e) => {
        e.preventDefault();
        if (location.pathname !== '/') {
            triggerLoading(() => {
                navigate('/');
                window.scrollTo(0, 0);
            });
        } else {
            window.scrollTo(0, 0);
        }
        setIsOpen(false);
    };

    const handleNavLinkClick = (e, link) => {
        if (link.type === 'route') {
            e.preventDefault();
            if (location.pathname !== link.href) {
                triggerLoading(() => {
                    navigate(link.href);
                    window.scrollTo(0, 0);
                });
            } else {
                window.scrollTo(0, 0);
            }
        }
        // For scroll links, default behavior (or smooth scroll) is fine, no loader needed usually unless requested? 
        // User said "jab me mera logo per ya kisi bhi button per click kru jisme next page aay ya fir back jao tab bhi ye loder show hona chiya" -> mostly for page transitions.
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

                        <a href="/" className="logo" onClick={handleScrollToTop}>
                            <div className="logo-wrapper" style={{ position: 'relative', display: 'inline-flex' }}>
                                <img
                                    src={imglogo}
                                    alt="Brand Logo"
                                    className="logo-image"
                                    style={{ opacity: 0 }} // Visually hide but keep for size
                                />
                                <div 
                                    className="logo-gradient-overlay" 
                                    style={{ 
                                        position: 'absolute', 
                                        inset: 0, 
                                        background: 'linear-gradient(135deg, var(--coral), var(--violet))',
                                        WebkitMaskImage: `url("${imglogo}")`, 
                                        WebkitMaskSize: 'contain', 
                                        WebkitMaskRepeat: 'no-repeat',
                                        WebkitMaskPosition: 'center',
                                        maskImage: `url("${imglogo}")`,
                                        maskSize: 'contain',
                                        maskRepeat: 'no-repeat',
                                        maskPosition: 'center'
                                    }}
                                ></div>
                            </div>
                        </a>

                        {/* Desktop Menu */}
                        <div className="desktop-menu">
                            {navLinks.map((link) => (
                                link.type === 'route' ? (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="nav-link"
                                        onClick={(e) => handleNavLinkClick(e, link)}
                                    >
                                        {link.name}
                                    </a>
                                ) : (
                                    <a key={link.name} href={link.href} className="nav-link">
                                        {link.name}
                                    </a>
                                )
                            ))}
                        </div>

                        {/* Mobile Menu Button Modified */}
                        <button
                            className={`mobile-toggle ${isOpen ? 'open' : ''}`}
                            onClick={toggleMenu}
                            aria-label="Toggle menu"
                        >
                            <div className="hamburger-box">
                                <span className="hamburger-line"></span>
                                <span className="hamburger-line"></span>
                                <span className="hamburger-line"></span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mobile Dropdown */}
                <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
                    {navLinks.map((link, index) => (
                        link.type === 'route' ? (
                            <a
                                key={link.name}
                                href={link.href}
                                className="mobile-link"
                                onClick={(e) => handleNavLinkClick(e, link)}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {link.name}
                            </a>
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
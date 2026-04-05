import React from 'react';
import { useLocation } from 'react-router-dom';
import '../Style/Footer.css';

const Footer = () => {
  const location = useLocation();
  const isProject = location.pathname.includes('/project-details');
  const year = new Date().getFullYear();

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="page-wrapper">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />

      <footer id="contact" className="footer-section">

        {/* ── CTA Band ── */}
        <div className="footer-cta">
          <span className="cta-label">Let's collaborate</span>
          <h2 className="cta-heading">Got a project in mind?</h2>
          <p className="cta-sub">I'm open to new opportunities. Let's build something amazing together.</p>
          <a href="mailto:Vermayash182@gmail.com" className="cta-email-btn">
            <i className="fa-solid fa-envelope" />
            Vermayash182@gmail.com
          </a>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="footer-bottom">
          <div className="footer-inner">

            {/* Left: Brand */}
            <div className="footer-brand">
              <div className="footer-brand-name">
                Yash <span>Verma</span>
              </div>
              <div className="footer-brand-tagline">UI/UX Designer · India, Rajasthan</div>
            </div>

            {/* Center: Nav links */}
            <nav className="footer-links">
              {isProject ? (
                <>
                  <a href="#about-project" onClick={e => scrollTo(e, 'about-project')} className="footer-link">About Project</a>
                  <a href="#design-system" onClick={e => scrollTo(e, 'design-system')} className="footer-link">Design System</a>
                  <a href="#visual-showcase" onClick={e => scrollTo(e, 'visual-showcase')} className="footer-link">Showcase</a>
                </>
              ) : (
                <>
                  <a href="#about" className="footer-link">About</a>
                  <a href="#tools" className="footer-link">Tools</a>
                  <a href="#projects" className="footer-link">Projects</a>
                  <a href="#contact" className="footer-link">Contact</a>
                </>
              )}
            </nav>

            {/* Right: Socials + copyright */}
            <div className="footer-right">
              <div className="footer-socials">
                <a className="social-btn" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="fa-brands fa-instagram" />
                </a>
                <a
                  href="https://www.linkedin.com/in/yash-verma-217a89244"
                  className="social-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <i className="fa-brands fa-linkedin-in" />
                </a>
                <a href="tel:+919799188380" className="social-btn" aria-label="Phone">
                  <i className="fa-solid fa-phone" />
                </a>
              </div>
              <div className="footer-copy">© {year} Yash Verma · All rights reserved</div>
            </div>

          </div>
        </div>

      </footer>
    </div>
  );
};

export default Footer;
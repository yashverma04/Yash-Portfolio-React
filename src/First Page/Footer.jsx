import React from 'react';
import { useLocation } from 'react-router-dom'; 
import '../Style/Footer.css';

const Footer = () => {
  const location = useLocation();
  const isProjectPage = location.pathname.includes('/project-details');

  // === NEW FUNCTION: Scroll Logic ===
  const scrollToSection = (e, sectionId) => {
    e.preventDefault(); // Default jump ko rokta hai
    
    // Element ko ID ke through dhundna
    const element = document.getElementById(sectionId);
    
    if (element) {
      // Agar element mil gaya to smooth scroll karo
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.warn(`Element with id "${sectionId}" not found!`);
    }
  };

  return (
    <div className="page-wrapper">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />

      <footer id="contact" className="footer-section">
        <div className="blue-blur-circle"></div>

        <div className="container">
          <div className="footer-grid">

            <div className="footer-column">
              <h3>{isProjectPage ? "Project Index" : "Quick Link"}</h3>
              
              <div className="footer-links">
                <ul>
                  {isProjectPage ? (
                    // === OPTION A: Project Page Links with Scroll Logic ===
                    <>
                      <li>
                        <a 
                          href="#about-project" 
                          onClick={(e) => scrollToSection(e, 'about-project')}
                        >
                          About the Project
                        </a>
                      </li>
                      <li>
                        <a 
                          href="#design-system" 
                          onClick={(e) => scrollToSection(e, 'design-system')}
                        >
                          Design System
                        </a>
                      </li>
                      <li>
                        <a 
                          href="#visual-showcase" 
                          onClick={(e) => scrollToSection(e, 'visual-showcase')}
                        >
                          Visual Showcase
                        </a>
                      </li>
                    </>
                  ) : (
                    // === OPTION B: Home Page Links ===
                    <>
                      <li><a href="#">About Me</a></li>
                      <li><a href="#tools">Tools</a></li>
                      <li><a href="#projects">Projects</a></li>
                      <li><a href="#contact">Contact Us</a></li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <div className="footer-column">
              <h3>Contact</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <div className="icon-box"><i className="fa-solid fa-envelope"></i></div>
                  <span>Vermayash182@gmail.com</span>
                </div>
                <div className="contact-item">
                  <div className="icon-box"><i className="fa-solid fa-location-dot"></i></div>
                  <span>India, Rajasthan</span>
                </div>
                <div className="contact-item">
                  <div className="icon-box"><i className="fa-solid fa-phone"></i></div>
                  <span>+91-9799188380</span>
                </div>
              </div>

              <div className="social-icons">
    {/* Instagram Button */}
    <a 
      // href="https://www.instagram.com/aapka_username" 
      className="social-btn" 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <i className="fa-brands fa-instagram"></i>
    </a>

    {/* LinkedIn Button */}
    <a 
      href="https://www.linkedin.com/in/yash-verma-217a89244?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
      className="social-btn" 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <i className="fa-brands fa-linkedin-in"></i>
    </a>
</div>
            </div>
          </div>

          <div className="bottom-bar">
            <div>&copy; Yash Verma 2025 | All Rights Reserved</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
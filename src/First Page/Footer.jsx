import React from 'react';
import '../Style/Footer.css';

const Footer = () => {

  return (
    <div className="page-wrapper">
      {/* Font Awesome CDN Link */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />

      {/* FOOTER START */}
      {/* 👇 YAHAN id="contact" ADD KIYA HAI */}
      <footer id="contact" className="footer-section">

        {/* BLURRED MOVING CIRCLE */}
        <div className="blue-blur-circle"></div>

        <div className="container">
          <div className="footer-grid">

            {/* Quick Links Column */}
            <div className="footer-column">
              <h3>Quick Link</h3>
              <div className="footer-links">
                <ul>
                  <li><a href="#">About Me</a></li>
                  <li><a href="#tools">Tools</a></li> {/* Tools ka link update kar diya */}
                  {/* Change #Projects to #projects (small p) */}
                  <li><a href="#projects">Projects</a></li>
                  <li><a href="#contact">Contact Us</a></li>
                </ul>
              </div>
            </div>

            {/* Contact Column */}
            <div className="footer-column">
              <h3>Contact</h3>

              <div className="contact-info">
                {/* Email */}
                <div className="contact-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <span>Vermayash182@gmail.com</span>
                </div>

                {/* Address */}
                <div className="contact-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <span>India, Rajasthan</span>
                </div>

                {/* Phone */}
                <div className="contact-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <span>+91-9799188380</span>
                </div>
              </div>

              {/* Social Icons */}
              <div className="social-icons">
                <div className="social-btn">
                  <i className="fa-brands fa-instagram"></i>
                </div>
                <div className="social-btn">
                  <i className="fa-brands fa-linkedin-in"></i>
                </div>
                <div className="social-btn">
                  <i className="fa-brands fa-twitter"></i>
                </div>
                <div className="social-btn">
                  <i className="fa-brands fa-facebook-f"></i>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="bottom-bar">
            <div>
              &copy; Yash Verma 2025 | All Rights Reserved
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
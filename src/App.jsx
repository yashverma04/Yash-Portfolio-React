import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Existing imports
import Navbar from './First Page/Navbar';
import About from "./First Page/About";
import Tools from './First Page/Tools';
import MyProject from './First Page/MyProject';
import Footer from './First Page/Footer';
import ProjectDetails from './First Page/ProjectDetails';

// Footer Wrapper Component
const FooterWrapper = () => {
  const location = useLocation();
  const isProjectPage = location.pathname.includes('/project-details');
  return <Footer isProjectView={isProjectPage} />;
};

function App() {
  useEffect(() => {
    // ===== CUSTOM CURSOR =====
    const cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    const cursorDot = document.createElement('div');
    cursorDot.id = 'cursor-dot';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    const moveCursor = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      // Smooth follow effect
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      dotX += (mouseX - dotX) * 0.4;
      dotY += (mouseY - dotY) * 0.4;

      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top = dotY + 'px';

      requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', moveCursor);
    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));
    animate();

    // ===== SCROLL PROGRESS BAR =====
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    document.body.appendChild(progressBar);

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      progressBar.style.width = scrollPercent + '%';
    };

    window.addEventListener('scroll', updateProgress);

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', updateProgress);
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
      if (cursorDot.parentNode) cursorDot.parentNode.removeChild(cursorDot);
      if (progressBar.parentNode) progressBar.parentNode.removeChild(progressBar);
    };
  }, []);

  return (
    <Router>
      <div>
        <Navbar />

        <Routes>
          {/* Route 1: Home Page */}
          <Route path="/" element={
            <>
              <div id="about-section">
                <About />
              </div>

              <div id="tools-section">
                <Tools />
              </div>

              <div id="project-section">
                <MyProject />
              </div>
            </>
          } />

          {/* Route 2: Project Details Page */}
          <Route path="/project-details/:id" element={<ProjectDetails />} />
        </Routes>

        <FooterWrapper />

      </div>
    </Router>
  )
}

export default App;
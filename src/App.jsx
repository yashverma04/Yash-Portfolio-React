import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Existing imports
import Navbar from './First Page/Navbar';
import About from "./First Page/About";
import Tools from './First Page/Tools';
import MyProject from './First Page/MyProject';
import Footer from './First Page/Footer';
import ProjectDetails from './First Page/ProjectDetails'; 

function App() {
  return (
    <Router>
      <div>
        <Navbar />

        <Routes>
          {/* Route 1: Home Page */}
          <Route path="/" element={
            <>
              {/* ID ADD KIYA: Taaki Footer link yahan jump kar sake */}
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

        <Footer />
      </div>
    </Router>
  )
}

export default App;
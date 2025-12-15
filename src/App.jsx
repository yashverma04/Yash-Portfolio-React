import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'; // 1. useLocation add kiya

// Existing imports
import Navbar from './First Page/Navbar';
import About from "./First Page/About";
import Tools from './First Page/Tools';
import MyProject from './First Page/MyProject';
import Footer from './First Page/Footer';
import ProjectDetails from './First Page/ProjectDetails'; 

// 2. Ek Naya Component banaya jo URL check karega
const FooterWrapper = () => {
  const location = useLocation(); // Current URL pata karega
  
  // Check karega ki kya URL me '/project-details' included hai?
  // Agar haan, to isProjectPage = true hoga
  const isProjectPage = location.pathname.includes('/project-details');

  // Footer ko prop pass kar diya
  return <Footer isProjectView={isProjectPage} />;
};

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

        {/* 3. Yaha Direct Footer ki jagah FooterWrapper lagaya */}
        {/* Kyunki ye Router ke andar hai, isliye ye URL detect kar payega */}
        <FooterWrapper />
        
      </div>
    </Router>
  )
}

export default App;
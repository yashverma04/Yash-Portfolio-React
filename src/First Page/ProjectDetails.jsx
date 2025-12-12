import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import "../Style/ProjectDetails.css";  // ✅ Folder 'Style' aur File 'ProjectDetails.css'
import myButtonImage from '../assets/back.png';

// --- IMPORTS ---
// (Apke existing imports yahan same rahenge)
import p1Dashboard from '../assets/Mycable Tv landing Page/Screen 1.png';
import p1Mob1 from '../assets/Mycable Tv landing Page/Mobile view 2.png';
import p1Mob2 from '../assets/Mycable Tv landing Page/Mobile view.png';
import p1Mob3 from '../assets/Mycable Tv landing Page/Mobile view 3.png';

import p2Dashboard from '../assets/Smart Bot Ai Deshboad and Mobile/1.png';
import p2Mob1 from '../assets/Smart Bot Ai Deshboad and Mobile/Mobile 1.png';
import p2Mob2 from '../assets/Smart Bot Ai Deshboad and Mobile/Mobile 2.png';
import p2Mob3 from '../assets/Smart Bot Ai Deshboad and Mobile/Mobile 3.png';

import p3Dashboard from '../assets/Daily Travel/Daily Travel Desktop.png';
import p4Dashboard from '../assets/FDDI/FDDI Desktop.png';

const projectsData = [
  // ... Apka data same rahega ...
  {
    id: 1,
    title: "My Cable TV",
    description: "MyCableTV is a digital platform designed to bridge the gap between traditional cable services and modern streaming interfaces.",
    subDescription: "The goal was to create a landing page and user dashboard that allows customers to easily browse channel packs, manage their subscriptions, and get support.",
    features: ["Customized Channel Packs", "Real-time Usage Tracking", "HD & 4K Content", "24/7 Support"],
    role: "UI/UX Designer",
    tools: "Figma, Photoshop",
    timeline: "3 Weeks",
    designSystem: {
      font: "Roboto",
      colors: ["#FF9F43", "#3B3B58", "#00D2D3", "#2E86DE"]
    },
    dashboardImage: p1Dashboard,
    mobileImage1: p1Mob1,
    mobileImage2: p1Mob2,
    mobileImage3: p1Mob3
  },
  {
    id: 2,
    title: "Smart Boat Ai",
    description: "Smart Boat Ai is an innovative solution for marine navigation using artificial intelligence.",
    subDescription: "Focused on creating an intuitive dashboard for captains to monitor fuel, route efficiency, and weather conditions in real-time.",
    features: ["AI Route Planning", "Weather Alerts", "Fuel Optimization", "Voice Commands"],
    role: "Product Designer",
    tools: "Figma, React",
    timeline: "4 Weeks",
    designSystem: {
      font: "Poppins",
      colors: ["#10AC84", "#54A0FF", "#5F27CD", "#FFFFFF"]
    },
    dashboardImage: p2Dashboard,
    mobileImage1: p2Mob1,
    mobileImage2: p2Mob2,
    mobileImage3: p2Mob3
  },
  {
    id: 3,
    title: "Daily Travel",
    description: "A travel booking platform focused on creating memorable journeys.",
    subDescription: "Designed a clean interface for booking hotels and homestays easily.",
    features: ["Easy Booking Flow", "Destination Guides", "User Reviews", "Secure Payments"],
    role: "UI Designer",
    tools: "Figma, Adobe XD",
    timeline: "2 Weeks",
    designSystem: {
      font: "Open Sans",
      colors: ["#FF6B6B", "#4ECDC4", "#FFE66D", "#1A535C"]
    },
    dashboardImage: p3Dashboard,
  },
  {
    id: 4,
    title: "FDDI",
    description: "Fashion Design and Development Institute landing page redesign.",
    subDescription: "Highlighting fashion trends and academic courses with a modern look.",
    features: ["Course Showcase", "Student Gallery", "Event Calendar", "Alumni Network"],
    role: "Web Designer",
    tools: "Figma, Illustrator",
    timeline: "3 Weeks",
    designSystem: {
      font: "Montserrat",
      colors: ["#2C3E50", "#E74C3C", "#ECF0F1", "#3498DB"]
    },
    dashboardImage: p4Dashboard,
  }
];

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.id === parseInt(id));

  // ✅ OPTIMIZED VARIANTS (Parent controls Children)
  
  // Container ke liye: Yeh khud animate nahi hoga, bas children ko stagger karega
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Har child 0.3s ke baad aayega (Smooth flow)
        delayChildren: 0.2
      }
    }
  };

  // Single Item Animation (Features / Colors ke liye)
  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } // Smooth slow rise
    }
  };

  // Section Fade Up (Blocks ke liye)
  const sectionVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1.0, ease: "easeOut" } 
    }
  };

  const imageAnim = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 1.2, ease: "easeInOut" } 
    }
  };

  if (!project) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>Project not found!</h2>
        <img
          src={myButtonImage}
          alt="Go Back"
          onClick={() => navigate('/')}
          className="btn-back-img"
          style={{ cursor: 'pointer', width: '150px' }}
        />
      </div>
    );
  }

  return (
    <div className="project-details-page">
      
      {/* OVERVIEW SECTION */}
      <motion.div 
        className="overview-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} // Amount kam kiya taki jaldi load ho
        variants={sectionVariant}
      >
        <div className="container-custom">
          <div className="project-header-layout">
            <div className="project-info-left">
              <h1 className="section-title">About the Project</h1>
              <p className="project-desc">{project.description}</p>
              <p className="project-desc">{project.subDescription}</p>
              
              {/* Features Block with Staggered Children */}
              <div className="features-block">
                <h3>Key Features:</h3>
                <motion.ul 
                  className="feature-grid"
                  variants={staggerContainer} // Parent trigger karega
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  {project.features.map((feature, index) => (
                    <motion.li 
                      key={index} 
                      className="feature-item"
                      variants={itemVariant} // Child bas apne instructions follow karega
                    >
                      <span className="check-icon">✔</span> {feature}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
            
            <motion.div 
              className="project-info-right"
              variants={sectionVariant}
            >
              <div className="info-card">
                <span className="info-label">Role</span>
                <h4 className="info-value">{project.role}</h4>
              </div>
              <div className="info-card">
                <span className="info-label">Tools Used</span>
                <h4 className="info-value">{project.tools}</h4>
              </div>
              <div className="info-card">
                <span className="info-label">Timeline</span>
                <h4 className="info-value">{project.timeline}</h4>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* DESIGN SYSTEM SECTION */}
      {project.designSystem && (
        <motion.div 
          className="design-system-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={sectionVariant}
        >
          <div className="container-custom">
            <h2 className="section-title">Design System</h2>
            <div className="ds-layout">
              <div className="ds-left">
                <p className="typo-label">Typography: {project.designSystem.font}</p>
                <div style={{ fontFamily: project.designSystem.font }}>
                  <h1 className="ds-h1">Heading 1</h1>
                  <h3 className="ds-h3">Heading 3</h3>
                  <p className="ds-body">
                    {project.designSystem.font} Regular (Body Text) - The quick brown fox jumps over the lazy dog. 1234567890
                  </p>
                </div>
              </div>
              
              <div className="ds-right">
                <h4 className="color-section-title">Color Palette</h4>
                {/* Color Row Staggered */}
                <motion.div 
                  className="color-row"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {project.designSystem.colors.map((color, index) => (
                    <motion.div 
                      key={index} 
                      className="color-item"
                      variants={itemVariant}
                    >
                      <div className="color-circle" style={{ backgroundColor: color }}></div>
                      <span className="color-hex">{color}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* VISUAL SHOWCASE SECTION */}
      <div className="design-system-section">
        <div className="container-custom">
          <motion.div 
            className="title-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariant}
          >
            <h2 className="section-title">
              Visual Showcase
              <span className="title-underline"></span>
            </h2>
          </motion.div>

          {/* DASHBOARD IMAGE */}
          {project.dashboardImage && (
            <motion.div 
              className="dashboard-container"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }} // Thoda sa dikhte hi load ho
              variants={imageAnim}
              // Add will-change to optimize GPU usage
              style={{ willChange: "opacity, transform" }} 
            >
              <h3 className="dashboard-heading">Dashboard View</h3>
              <div className="image-wrapper">
                <img
                  src={project.dashboardImage}
                  alt="Dashboard View"
                  className="dashboard-img"
                  loading="lazy" // Lazy loading added
                />
              </div>
            </motion.div>
          )}

          {/* MOBILE IMAGES */}
          {(project.mobileImage1 || project.mobileImage2 || project.mobileImage3) && (
            <div className="dashboard-container" style={{ marginTop: '50px' }}>
              <motion.h3 
                className="dashboard-heading"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0 }}
              >
                Mobile View
              </motion.h3>
              
              <motion.div 
                className="mobile-gallery-row"
                variants={staggerContainer} // Parent trigger
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              >
                {project.mobileImage1 && (
                  <motion.img 
                    src={project.mobileImage1} 
                    alt="Mobile UI 1" 
                    className="mobile-img" 
                    variants={itemVariant} 
                    loading="lazy"
                  />
                )}
                {project.mobileImage2 && (
                  <motion.img 
                    src={project.mobileImage2} 
                    alt="Mobile UI 2" 
                    className="mobile-img" 
                    variants={itemVariant}
                    loading="lazy"
                  />
                )}
                {project.mobileImage3 && (
                  <motion.img 
                    src={project.mobileImage3} 
                    alt="Mobile UI 3" 
                    className="mobile-img" 
                    variants={itemVariant}
                    loading="lazy"
                  />
                )}
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
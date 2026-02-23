import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { motion } from 'framer-motion';
import "../Style/ProjectDetails.css";
import myButtonImage from '../assets/back.png';
import { useLoader } from '../Context/LoaderContext';

// --- IMPORTS ---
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

import p5Dashboard from '../assets/StaySoft/StaySoft Desktop.png';
import p5Mob1 from '../assets/StaySoft/Mobile1.png';
import p5Mob2 from '../assets/StaySoft/Mobile2.png';
import p5Mob3 from '../assets/StaySoft/Mobile3.png';
// --- DATA (UPDATED WITH DESIGN-FOCUSED FEATURES) ---
const projectsData = [
  {
    id: 1,
    title: "MyCableTV",
    introHeading: "India's First Digital Platform for Cable TV Management.",
    description: "MyCableTV is a comprehensive digital solution that connects subscribers with their Local Cable TV Service Providers. It simplifies the management of Set Top Box connections, bill payments, and service requests through a unified interface.",
    subDescription: "The platform empowers users to manage prepaid/postpaid payments, view invoices, and track payment history while providing a direct channel for raising service requests and managing account details.",
    // Updated Features: Focused on Dashboard & UX
    features: [
      "Online Bill Payments (Prepaid/Postpaid)",
      "Service Request Management",
      "Invoice & Payment History Tracking",
      "Set-Top Box Account Control"
    ],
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
    title: "Smart Bot AI",
    introHeading: "Meet Smart Bot AI: Your Intelligent Digital Assistant.",
    description: "In a world where speed matters, Smart Bot AI is your bridge to instant answers and seamless automation.",
    subDescription: "Powered by cutting-edge Natural Language Processing (NLP), Smart Bot AI understands more than just keywords—it understands you. Whether you are asking complex questions or looking to automate daily tasks, our intelligent agent interprets your needs and responds with precision.",
    // Updated Features: Focused on Chat UI & Visualization
    features: [
      "Minimalist Chat Interface",
      "Voice Interaction Visuals",
      "Data-Driven Dashboard",
      "Adaptive Dark Mode"
    ],
    role: "UI/UX Designer",
    tools: "Figma, Photoshop, Illustrator",
    timeline: "1 Week",
    designSystem: {
      font: "Poppins",
      colors: ["#002C70", "#4DB848", "#F57272", "#F8F8F8"]
    },
    dashboardImage: p2Dashboard,
    mobileImage1: p2Mob1,
    mobileImage2: p2Mob2,
    mobileImage3: p2Mob3
  },
  {
    id: 3,
    title: "Daily Travel",
    introHeading: "Daily Travel: Your Companion for Memorable Journeys.",
    description: "The primary goal of this landing page is to inspire wanderlust while providing a direct interface for users to book accommodations like hotels and homestays.",
    subDescription: "The design utilizes a clean, professional aesthetic with a blue and white color palette to build trust. It seamlessly combines functional booking tools with editorial-style content to engage users at every stage of their travel planning process.",
    // Updated Features: Focused on Booking UX & Visuals
    features: [
      "Immersive Hero Section",
      "Simplified Booking Steps",
      "Interactive Map UI",
      "Trust-Centric Layout"
    ],
    role: "UI Designer",
    tools: "Figma, Adobe XD",
    timeline: "2 Weeks",
    designSystem: {
      font: "Open Sans",
      colors: ["#142748", "#282828", "#FFFFFF"]
    },
    dashboardImage: p3Dashboard,
  },
  {
    id: 4,
    title: "FDDI",
    introHeading: "FDDI: Shaping the Future of Fashion & Footwear Design.",
    description: "A strategic redesign of the FDDI web presence to align with global fashion standards. The goal was to create a dynamic platform that attracts creative talent and simplifies the admission journey.",
    subDescription: "Utilizing a 'Growth & Nature' color palette (Leaf Green & Forest Green), the interface balances academic professionalism with creative flair. Key sections like Student Work and Industry Partners are highlighted to build credibility and inspire future designers.",
    // Updated Features: Focused on Editorial Style & Structure
    features: [
      "Editorial Style Layout",
      "Dynamic Portfolio Grid",
      "Clear Navigation Structure",
      "Visual Hierarchy"
    ],
    role: "Web Designer",
    tools: "Figma, Illustrator",
    timeline: "3 Weeks",
    designSystem: {
      font: "Montserrat",
      colors: [
        "#6A9E28", "#132714", "#F7F5F1", "#E8F3DE", "#E1F5FE", "#FFFFFF", "#333333", "#666666"
      ]
    },
    dashboardImage: p4Dashboard,
  },
  {
    id: 5,
    title: "Stay Soft",
    introHeading: "Stay Soft: Crafting Digital Spaces for Modern Living.",
    description: "Stay Soft is a premium furniture and home decor storefront designed to simplify the journey from inspiration to home styling. The interface focuses on high-fidelity imagery and product storytelling, allowing users to experience the craftsmanship of each piece digitally.",
    subDescription: "The design prioritizes 'Spatial Experience'—ensuring that every furniture piece feels tangible. Through a minimalist layout, refined typography, and intuitive filtering by room or material, I focused on creating a frictionless path to purchase while maintaining a sophisticated brand identity.",
    // Updated Features for Furniture E-commerce
    features: [
      "Material & Texture Selector UI",
      "Interactive Dimension Guides",
      "Room-wise Curated Collections",
      "Minimalist Product Storytelling"
    ],
    role: "UI/UX Designer",
    tools: "Figma, Adobe Illustrator",
    timeline: "2 Weeks",
    designSystem: {
      font: "Inter",
      colors: ["#F5F7FA", "#333333ff", "#FF636C", "#48566A"] // Suggested: Wood Tan, Charcoal, Cream, Grey
    },
    dashboardImage: p5Dashboard,
    mobileImage1: p5Mob1,
    mobileImage2: p5Mob2,
    mobileImage3: p5Mob3
  },
];

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { triggerLoading } = useLoader();

  const [project, setProject] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadingProject, setLoadingProject] = useState(true);

  useEffect(() => {
    const getProject = async () => {
      setLoadingProject(true);
      // Check if ID is a number (static) or string/uuid (dynamic)
      const staticId = parseInt(id);
      const staticProject = projectsData.find((p) => p.id === staticId);

      if (staticProject) {
        setProject(staticProject);
        setLoadingProject(false);
      } else {
        try {
          const { data, error } = await supabase
            .from('projects')
            .select('*')
            .eq('id', id)
            .single();

          if (error) throw error;

          if (data) {
            setProject({
              ...data,
              designSystem: data.designSystem || { font: 'Inter', colors: [] }
            });
          }
        } catch (err) {
          console.error("Error fetching project details:", err);
        } finally {
          setLoadingProject(false);
        }
      }
    };

    setIsLoaded(false);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    getProject();

    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, [id, pathname]);

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const sectionVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.0, ease: "easeOut" } }
  };

  const imageAnim = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: "easeInOut" } }
  };

  if (loadingProject) {
    return <div style={{ textAlign: 'center', padding: '100px 20px', color: 'white' }}>Loading project details...</div>;
  }

  if (!project) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>Project not found!</h2>
        <img
          src={myButtonImage}
          alt="Go Back"
          onClick={() => triggerLoading(() => navigate('/'))}
          className="btn-back-img"
          style={{ cursor: 'pointer', width: '150px', marginTop: '20px' }}
        />
      </div>
    );
  }

  return (
    <div className="project-details-page">

      {/* OVERVIEW SECTION */}
      <motion.div
        id="about-project"
        className="overview-section"
        initial="hidden"
        whileInView={isLoaded ? "visible" : undefined}
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionVariant}
      >
        <div className="container-custom">
          <div className="project-header-layout">
            <div className="project-info-left">
              <h1 className="section-title">About the Project</h1>

              {/* --- BOLD INTRO HEADING --- */}
              {project.introHeading && (
                <h3 className="intro-heading">{project.introHeading}</h3>
              )}

              <p className="project-desc">{project.description}</p>
              <p className="project-desc">{project.subDescription}</p>

              <div className="features-block">
                <h3>Key Features:</h3>
                <motion.ul
                  className="feature-grid"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView={isLoaded ? "visible" : undefined}
                  viewport={{ once: true, amount: 0.2 }}
                >
                  {project.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      className="feature-item"
                      variants={itemVariant}
                    >
                      {/* \u2714 tick mark hai aur \uFE0E text mode force karta hai */}
                      <span className="check-icon">{"\u2714\uFE0E"}</span> {feature}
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
              <div className="info-card" style={{ marginTop: '20px' }}>
                <span className="info-label">Tools Used</span>
                <h4 className="info-value">{project.tools}</h4>
              </div>
              <div className="info-card" style={{ marginTop: '20px' }}>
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
          id="design-system"
          className="design-system-section"
          initial="hidden"
          whileInView={isLoaded ? "visible" : undefined}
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
                <motion.div
                  className="color-row"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView={isLoaded ? "visible" : undefined}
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
      <div id="visual-showcase" className="design-system-section">
        <div className="container-custom">
          <motion.div
            className="title-wrapper"
            initial="hidden"
            whileInView={isLoaded ? "visible" : undefined}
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
              whileInView={isLoaded ? "visible" : undefined}
              viewport={{ once: true, amount: 0.1 }}
              variants={imageAnim}
              style={{ willChange: "opacity, transform" }}
            >
              <h3 className="dashboard-heading">Dashboard View</h3>
              <div className="image-wrapper">
                <img
                  src={project.dashboardImage}
                  alt="Dashboard View"
                  className="dashboard-img"
                  loading="lazy"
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
                whileInView={isLoaded ? { opacity: 1 } : undefined}
                viewport={{ once: true }}
                transition={{ duration: 1.0 }}
              >
                Mobile View
              </motion.h3>

              <motion.div
                className="mobile-gallery-row"
                variants={staggerContainer}
                initial="hidden"
                whileInView={isLoaded ? "visible" : undefined}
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
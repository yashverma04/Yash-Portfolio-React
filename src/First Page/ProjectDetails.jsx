import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import "../Style/ProjectDetails.css";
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

// --- DATA ---
const projectsData = [
  {
    id: 1,
    title: "MyCableTV",
    introHeading: "India's First Digital Platform for Cable TV Management.",
    description: "MyCableTV is a comprehensive digital solution that connects subscribers with their Local Cable TV Service Providers. It simplifies the management of Set Top Box connections, bill payments, and service requests through a unified interface.",
    subDescription: "The platform empowers users to manage prepaid/postpaid payments, view invoices, and track payment history while providing a direct channel for raising service requests and managing account details.",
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
      colors: ["#F5F7FA", "#333333ff", "#FF636C", "#48566A"]
    },
    dashboardImage: p5Dashboard,
    mobileImage1: p5Mob1,
    mobileImage2: p5Mob2,
    mobileImage3: p5Mob3
  },
];

const ProjectDetails = () => {
  const { id } = useParams();
  const { pathname } = useLocation();
  const project = projectsData.find((p) => p.id === parseInt(id));

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const fadeScale = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  if (!project) {
    return (
      <div className="pd-not-found">
        <h2>Project not found!</h2>
      </div>
    );
  }

  return (
    <div className="pd-main">
      {/* Background Glowing Orbs */}
      <div className="pd-orb pd-orb-1"></div>
      <div className="pd-orb pd-orb-2"></div>

      {/* 
        PATTERN: IMMERSIVE EDITORIAL LAYOUT
        Centered huge hero -> Full width image -> Left Label / Right Content Rows
      */}

      {/* 1. HERO SECTION */}
      <motion.section 
        className="pd-hero"
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
        variants={stagger}
      >
        <div className="pd-container">
          <motion.div className="pd-hero-center" variants={fadeUp}>
            <span className="pd-badge">Case Study</span>
            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-subtitle">{project.introHeading}</p>
          </motion.div>

          <motion.div className="pd-meta-bar" variants={fadeUp}>
            <div className="pd-meta-item">
              <span className="pd-meta-label">Role</span>
              <span className="pd-meta-value">{project.role}</span>
            </div>
            <div className="pd-meta-item">
              <span className="pd-meta-label">Tools</span>
              <span className="pd-meta-value">{project.tools}</span>
            </div>
            <div className="pd-meta-item">
              <span className="pd-meta-label">Timeline</span>
              <span className="pd-meta-value">{project.timeline}</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 2. CONTENT ROWS (Left Label, Right Value) */}
      <section className="pd-content">
        <div className="pd-container">
          
          {/* Overview Row */}
          <motion.div 
            className="pd-row"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <div className="pd-col-label">
              <h3>Overview</h3>
            </div>
            <div className="pd-col-content">
              <p className="pd-text-large">{project.description}</p>
              <p className="pd-text-regular">{project.subDescription}</p>
            </div>
          </motion.div>

          {/* Features Row */}
          <motion.div 
            className="pd-row"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <div className="pd-col-label">
              <h3>Key Features</h3>
            </div>
            <div className="pd-col-content">
              <div className="pd-features-grid">
                {project.features.map((feature, idx) => (
                  <div key={idx} className="pd-feature-card">
                    <span className="pd-feature-dot"></span>
                    <span className="pd-feature-text">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Design System Row */}
          {project.designSystem && (
            <motion.div 
              className="pd-row"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="pd-col-label">
                <h3>Design System</h3>
              </div>
              <div className="pd-col-content">
                <div className="pd-ds-flex">
                  <div className="pd-ds-typo">
                    <p className="pd-ds-sublabel">Typography</p>
                    <div className="pd-typo-display">Aa</div>
                    <p className="pd-typo-font">{project.designSystem.font}</p>
                  </div>
                  <div className="pd-ds-colors">
                    <p className="pd-ds-sublabel">Color Palette</p>
                    <div className="pd-color-bubbles">
                      {project.designSystem.colors.map((col, i) => (
                        <div key={i} className="pd-bubble" style={{ backgroundColor: col }}>
                          <span className="pd-bubble-hex">{col}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Desktop Showcase Row */}
          {project.dashboardImage && (
            <motion.div 
              className="pd-row"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="pd-col-label">
                <h3>Desktop View</h3>
              </div>
              <div className="pd-col-content">
                <div className="pd-main-image-wrap">
                  <img src={project.dashboardImage} alt="Main Desktop Preview" className="pd-main-img" />
                </div>
              </div>
            </motion.div>
          )}

          {/* Mobile Screens Row */}
          {(project.mobileImage1 || project.mobileImage2 || project.mobileImage3) && (
            <motion.div 
              className="pd-row no-border last-row"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="pd-col-label">
                <h3>Mobile View</h3>
              </div>
              <div className="pd-col-content">
                <div className="pd-mobile-gallery">
                  {project.mobileImage1 && (
                    <div className="pd-mobile-wrap"><img src={project.mobileImage1} alt="Mobile 1" /></div>
                  )}
                  {project.mobileImage2 && (
                    <div className="pd-mobile-wrap"><img src={project.mobileImage2} alt="Mobile 2" /></div>
                  )}
                  {project.mobileImage3 && (
                    <div className="pd-mobile-wrap"><img src={project.mobileImage3} alt="Mobile 3" /></div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </section>

    </div>
  );
};

export default ProjectDetails;
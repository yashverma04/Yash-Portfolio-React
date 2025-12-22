import React, { useEffect, useRef, useState } from 'react';
// 1. useNavigate import karein
import { useNavigate } from 'react-router-dom';
import '../Style/MyProject.css';

// Images imports (Same as before)
import MyCableTV from '../assets/1.png';
import SmartBoatAi from '../assets/2.png';
import TravelProject from '../assets/3.png';
import FDDIProject from '../assets/4.png';
import GenkiProject from '../assets/5.png';
import CoffeeTownProject from '../assets/6.png';
import MyCableTVMobile from '../assets/MyCable Tv Mobile.png';
import SmartBoatAiMobile from '../assets/Smart Boat Mobile.png';
import FoodieMobile from '../assets/Foodie Mobile.png';

// 1. Grid Projects
const gridProjects = [
  { id: 1, category: "Web Design", title: "My Cable TV Landing Page Design", imageUrl: MyCableTV },
  { id: 2, category: "Web Design", title: "SMART BOT AI Landing Page Design", imageUrl: SmartBoatAi },
  { id: 3, category: "Web Design", title: "Daily Travel Landing Page Design", imageUrl: TravelProject },
  { id: 4, category: "Web Design", title: "FDDI Landing Page Design", imageUrl: FDDIProject },
  { id: 5, category: "Web Design", title: "Genki Landing Page Design", imageUrl: GenkiProject },
  { id: 6, category: "Coffee Town", title: "Coffee Town Landing Page Design", imageUrl: CoffeeTownProject },
];

// 2. Detailed Feature Projects
const featuredProjects = [
  {
    id: 'f1',
    title: "MyCableTV",
    description: "MyCableTV is a digital cable television service that delivers a wide range of entertainment, news, sports, and regional channels through high-quality cable infrastructure. Designed for households and businesses, MyCableTV offers flexible subscription plans, HD broadcasting, and reliable customer support. It combines traditional cable TV reliability with modern features like digital set-top boxes, parental controls, and value-added services.",
    imageUrl: MyCableTVMobile,
    highlightColor: "#0088ff"
  },
  {
    id: 'f2',
    title: "SMART BOT AI",
    description: "Smart Bot AI Smart Bot AI is an intelligent, conversational software agent powered by artificial intelligence (AI) and natural language processing (NLP) technologies. It is designed to understand user queries, provide accurate responses, and automate interactions in real-time across web, mobile, or enterprise platforms.",
    imageUrl: SmartBoatAiMobile,
    highlightColor: "#0088ff"
  },
  {
    id: 'f3',
    title: "Foodie",
    description: "Foodie serves as a comprehensive platform connecting diners with restaurants, offering a range of services that extend beyond simple food ordering. It functions as a restaurant aggregator, providing detailed information, extensive menus, and authentic user reviews to help patrons discover and choose dining options based on cuisine, location, ratings, and other preferences. Beyond discovery, Foodie facilitates food delivery, allowing users to conveniently order meals from a vast network of partner restaurants and have them delivered right to their homes.",
    imageUrl: FoodieMobile,
    highlightColor: "#0088ff"
  }
];

export const MyProject = () => {
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const featureRefs = useRef([]);

  // 2. Navigate hook initialize karein
  const navigate = useNavigate();

  const [headerVisible, setHeaderVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(Array(gridProjects.length).fill(false));
  const [featuresVisible, setFeaturesVisible] = useState(Array(featuredProjects.length).fill(false));

  // 3. Click Handler Function Banayein
  const handleCardClick = (id) => {
    // Ye line URL change karegi (Example: /project-details/1)
    navigate(`/project-details/${id}`);

    // Naye page par top se start karne ke liye
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Header Animation
            if (entry.target === headerRef.current) {
              setHeaderVisible(true);
            }

            // Grid Cards Animation
            const cardIndex = cardsRef.current.indexOf(entry.target);
            if (cardIndex !== -1) {
              setCardsVisible(prev => {
                const newVisible = [...prev];
                newVisible[cardIndex] = true;
                return newVisible;
              });
            }

            // Feature Sections Animation
            const featureIndex = featureRefs.current.indexOf(entry.target);
            if (featureIndex !== -1) {
              setFeaturesVisible(prev => {
                const newVisible = [...prev];
                newVisible[featureIndex] = true;
                return newVisible;
              });
            }

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    if (headerRef.current) observer.observe(headerRef.current);
    cardsRef.current.forEach(card => card && observer.observe(card));
    featureRefs.current.forEach(feat => feat && observer.observe(feat));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="main-container" id="projects">
      {/* 1. Header */}
      <div ref={headerRef} className={`header ${headerVisible ? 'visible' : ''}`}>
        <h1>My Projects</h1>
      </div>

      {/* 2. Top Grid (6 Items) */}
      <div className="projects-grid">
        {gridProjects.map((project, index) => (
          <div
            key={project.id}
            ref={el => cardsRef.current[index] = el}
            className={`project-card ${cardsVisible[index] ? 'visible' : ''}`}
            // 4. OnClick Event yahan lagaya hai
            onClick={() => handleCardClick(project.id)}
            // Pointer cursor taki user ko pata chale ye clickable hai
            style={{ cursor: 'pointer' }}
          >
            <div className="card-image-container">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="project-image"
              />
            </div>

            <div className="card-content">
              <div className="category">{project.category}</div>
              <h3 className="project-title">{project.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Detailed Features Section (Updated with Timeline) */}
      <div className="features-container">
        {/* Yeh background line hai */}
        <div className="timeline-line"></div>

        {featuredProjects.map((feature, index) => (
          <div
            key={feature.id}
            ref={el => featureRefs.current[index] = el}
            className={`feature-row ${featuresVisible[index] ? 'visible' : ''}`}
          >
            {/* Number Circle Marker */}
            <div className="feature-number">
              <span>{index + 1}</span>
            </div>

            <div className="feature-image-wrapper">
              <img
                src={feature.imageUrl}
                alt={feature.title}
                className="feature-image"
              />
            </div>

            <div className="feature-content">
              <h2 className="feature-title">{feature.title}</h2>
              <p className="feature-desc">
                <span className="brand-highlight">{feature.title}</span> {feature.description.replace(feature.title, '')}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default MyProject;
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Style/MyProject.css';
import { useLoader } from '../Context/LoaderContext';
import { supabase } from '../supabaseClient';


// Line 51: export const MyProject = () => { ...
// Line 57-59: state definitions
// Line 61-64: handleCardClick

// Line 106: return (
// Line 107: <div className="main-container" id="projects">
// I can add the Loader at the top of the return or bottom.

// Let's use multi_replace for safety.


// Images imports
import MyCableTV from '../assets/1.png';
import SmartBoatAi from '../assets/2.png';
import TravelProject from '../assets/3.png';
import FDDIProject from '../assets/4.png';
import StaySoftProject from '../assets/5Stay.png';
import CoffeeTownProject from '../assets/6.png';
import MyCableTVMobile from '../assets/MyCable Tv Mobile.png';
import SmartBoatAiMobile from '../assets/Smart Boat Mobile.png';
import FoodieMobile from '../assets/Foodie Mobile.png';

// 1. Grid Projects Data
const gridProjects = [
  { id: 1, category: "Web Design", title: "My Cable TV Landing Page Design", imageUrl: MyCableTV },
  { id: 2, category: "Web Design", title: "SMART BOT AI Landing Page Design", imageUrl: SmartBoatAi },
  { id: 3, category: "Web Design", title: "Daily Travel Landing Page Design", imageUrl: TravelProject },
  { id: 4, category: "Web Design", title: "FDDI Landing Page Design", imageUrl: FDDIProject },
  { id: 5, category: "Web Design", title: "Stay Soft Landing Page Design", imageUrl: StaySoftProject },
  { id: 6, category: "Web Design", title: "Coffee Town Landing Page Design", imageUrl: CoffeeTownProject },
];

// 2. Detailed Feature Projects Data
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
    description: " is an intelligent, conversational software agent powered by artificial intelligence (AI) and natural language processing (NLP) technologies. It is designed to understand user queries, provide accurate responses, and automate interactions in real-time across web, mobile, or enterprise platforms.",
    imageUrl: SmartBoatAiMobile,
    highlightColor: "#0088ff"
  },
  {
    id: 'f3',
    title: "Foodie",
    description: "Foodie serves as a comprehensive platform connecting diners with restaurants, offering a range of services that extend beyond simple food ordering. It functions as a restaurant aggregator, providing detailed information, extensive menus, and authentic user reviews to help patrons discover and choose dining options based on cuisine, location, ratings, and other preferences.",
    imageUrl: FoodieMobile,
    highlightColor: "#0088ff"
  }
];

export const MyProject = () => {
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const featureRefs = useRef([]);
  const navigate = useNavigate();

  const [headerVisible, setHeaderVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(Array(gridProjects.length).fill(false));
  const [featuresVisible, setFeaturesVisible] = useState(Array(featuredProjects.length).fill(false));
  const [dynamicProjects, setDynamicProjects] = useState([]);
  const { triggerLoading } = useLoader();

  useEffect(() => {
    const fetchDynamicProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        setDynamicProjects(data || []);
        // Update cardsVisible length for dynamic content
        setCardsVisible(prev => [...prev, ...Array((data || []).length).fill(false)]);
      } catch (err) {
        console.error('Error fetching dynamic projects:', err);
      }
    };
    fetchDynamicProjects();
  }, []);

  const combinedProjects = [
    ...gridProjects,
    ...dynamicProjects.map(p => ({
      id: p.id,
      category: p.category,
      title: p.title,
      imageUrl: p.imageUrl, // Supabase provides public URLs
      isDynamic: true,
      description: p.description
    }))
  ];

  const handleCardClick = (id) => {
    triggerLoading(() => {
      navigate(`/project-details/${id}`);
      window.scrollTo(0, 0);
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === headerRef.current) {
              setHeaderVisible(true);
            }

            const cardIndex = cardsRef.current.indexOf(entry.target);
            if (cardIndex !== -1) {
              setCardsVisible(prev => {
                const newVisible = [...prev];
                newVisible[cardIndex] = true;
                return newVisible;
              });
            }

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

    return () => observer.disconnect();
  }, [combinedProjects.length]);

  return (
    <>
      <div className="main-container" id="projects">
        {/* 1. Header Section */}
        <div ref={headerRef} className={`header ${headerVisible ? 'visible' : ''}`}>
          <h1>My Projects</h1>
        </div>

        {/* 2. Top Grid Section */}
        <div className="projects-grid">
          {combinedProjects.map((project, index) => (
            <div
              key={project.id}
              ref={el => cardsRef.current[index] = el}
              className={`project-card ${cardsVisible[index] ? 'visible' : ''}`}
              onClick={() => handleCardClick(project.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-image-container">
                <img src={project.imageUrl} alt={project.title} className="project-image" />
              </div>
              <div className="card-content">
                <div className="category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Detailed Features Section (With Alternating Slide Animation) */}
        <div className="features-container">
          <div className="timeline-line"></div>

          {featuredProjects.map((feature, index) => (
            <div
              key={feature.id}
              ref={el => featureRefs.current[index] = el}
              /* Yahan logic hai: 
                 Index 0 (MyCableTV) aur Index 2 (Foodie) -> Left slide ('feature-left')
                 Index 1 (SmartBot AI) -> Right slide ('feature-right')
              */
              className={`feature-row ${featuresVisible[index] ? 'visible' : ''} ${index % 2 === 0 ? 'feature-left' : 'feature-right'
                }`}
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
                  <span className="brand-highlight">{feature.title}</span>
                  {feature.description.replace(feature.title, '')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default MyProject;
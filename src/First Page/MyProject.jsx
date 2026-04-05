import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import '../Style/MyProject.css';
import { useLoader } from '../Context/LoaderContext';

// Images
import MyCableTV         from '../assets/1.png';
import SmartBoatAi       from '../assets/2.png';
import TravelProject     from '../assets/3.png';
import FDDIProject       from '../assets/4.png';
import StaySoftProject   from '../assets/5Stay.png';
import CoffeeTownProject from '../assets/6.png';
import MyCableTVMobile   from '../assets/MyCable Tv Mobile.png';
import SmartBoatAiMobile from '../assets/Smart Boat Mobile.png';
import FoodieMobile      from '../assets/Foodie Mobile.png';

const gridProjects = [
    { id: 1, num: '01', category: 'UI / UX', title: 'My Cable TV Landing Page',     image: MyCableTV         },
    { id: 2, num: '02', category: 'UI / UX', title: 'SMART BOT AI Landing Page',    image: SmartBoatAi       },
    { id: 3, num: '03', category: 'UI / UX', title: 'Daily Travel Landing Page',    image: TravelProject     },
    { id: 4, num: '04', category: 'UI / UX', title: 'FDDI Institute Landing Page',  image: FDDIProject       },
    { id: 5, num: '05', category: 'UI / UX', title: 'Stay Soft App Design',         image: StaySoftProject   },
    { id: 6, num: '06', category: 'UI / UX', title: 'Coffee Town Website',          image: CoffeeTownProject },
];

const caseStudiesTimeline = [
    {
        id: 'cs1',
        title: 'MyCableTV',
        desc: 'is a digital cable television service that delivers a wide range of entertainment, news, sports, and regional channels through high-quality cable infrastructure. Designed for households and businesses, MyCableTV offers flexible subscription plans, HD broadcasting, and reliable customer support. It combines traditional cable TV reliability with modern features like digital set-top boxes, parental controls, and value-added services.',
        image: MyCableTVMobile
    },
    {
        id: 'cs2',
        title: 'SMART BOT AI',
        desc: 'is an intelligent, conversational software agent powered by artificial intelligence (AI) and natural language processing (NLP) technologies. It is designed to understand user queries, provide accurate responses, and automate interactions in real-time across web, mobile, or enterprise platforms.',
        image: SmartBoatAiMobile
    },
    {
        id: 'cs3',
        title: 'Foodie App',
        desc: 'is a comprehensive food delivery and restaurant discovery platform. It provides users with an intuitive interface to browse local menus, track orders in real-time, and discover new culinary experiences with personalized recommendations, loyalty rewards, and a seamless checkout experience.',
        image: FoodieMobile
    }
];

/* Folder card with 3-layer stack */
const FolderCard = ({ project, onClick }) => {
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
    };
    return (
        <motion.div
            variants={cardVariants}
            className="folder-item"
            onClick={onClick}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onClick()}
        >
            <div className="card-stack">
                <div className="s-card s-back">  <img src={project.image} alt="" draggable="false" /></div>
                <div className="s-card s-mid">   <img src={project.image} alt="" draggable="false" /></div>
                <div className="s-card s-front"> <img src={project.image} alt={project.title} draggable="false" /></div>
            </div>
            <div className="folder-info">
                <div className="folder-top-row">
                    <span className="folder-num">{project.num}</span>
                    <span className="folder-arrow">↗</span>
                </div>
                <h3 className="folder-title">{project.title}</h3>
                <span className="folder-tag">{project.category}</span>
            </div>
        </motion.div>
    );
};

export const MyProject = () => {
    const navigate = useNavigate();
    const { triggerLoading } = useLoader();

    const goProject = (id) => {
        triggerLoading(() => { navigate(`/project-details/${id}`); window.scrollTo(0, 0); });
    };

    return (
        <section className="proj-section" id="projects">
            <div className="proj-blob1" />
            <div className="proj-blob2" />

            <div className="proj-inner">

                {/* ── Header ── */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="proj-header"
                >
                    <div>
                        <span className="proj-eyebrow">Portfolio</span>
                        <h2 className="proj-title">
                            Selected <span className="underline-accent">Works</span>
                        </h2>
                    </div>
                    <span className="proj-count">{gridProjects.length} Projects</span>
                </motion.div>

                {/* ── Folder Grid ── */}
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.15 } }
                    }}
                    className="portfolio-grid"
                >
                    {gridProjects.map(p => (
                        <FolderCard key={p.id} project={p} onClick={() => goProject(p.id)} />
                    ))}
                </motion.div>

                {/* ── Case Studies: Timeline Layout ── */}
                <div className="cs-section-gap">
                    <div className="cs-timeline-container">
                        {/* Central vertical line */}
                        <div className="cs-timeline-line" />

                        {caseStudiesTimeline.map((cs, i) => (
                            <motion.div
                                key={cs.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                                className={`cs-timeline-row ${i % 2 === 1 ? 'cs-row-reverse' : ''}`}
                                style={{ animation: "none" }} // Prevents CSS animations from fighting frame-motion
                            >
                                {/* Circle Number */}
                                <div className="cs-timeline-circle">
                                    {i + 1}
                                </div>

                                {/* Content Side */}
                                <div className="cs-timeline-content">
                                    <h2 className="cs-name">{cs.title}</h2>
                                    <p className="cs-desc">
                                        <span className="cs-brand">{cs.title}</span> {cs.desc}
                                    </p>
                                </div>

                                {/* Image Side */}
                                <div className="cs-timeline-img-wrap">
                                    <img src={cs.image} alt={cs.title} className="cs-timeline-img" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default MyProject;
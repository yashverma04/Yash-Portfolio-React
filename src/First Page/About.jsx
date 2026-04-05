import React from 'react';
import { Download, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Profile from '../assets/Profile.png';
import "../Style/About.css";
import myResume from '../assets/Resume/Resume.pdf';

export default function About() {
    const calculateExperience = () => {
        const start = new Date('2024-09-01');
        const today = new Date();
        const months = (today.getFullYear() - start.getFullYear()) * 12 + (today.getMonth() - start.getMonth());
        return (months / 12).toFixed(1);
    };
    const exp = calculateExperience();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
    };

    return (
        <>
            <div id="about" style={{ display: 'block', height: 0 }} />
            <section className="hero-wrap">
                <div className="hero-grid">

                    {/* ── Left: Text ── */}
                    <motion.div 
                        className="hero-text"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={containerVariants}
                        style={{ opacity: 1, transform: "none", animation: "none" }} // Override old CSS classes
                    >
                        <motion.div variants={itemVariants} className="status-pill">
                            <span className="status-dot" />
                            Available for work
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="hero-name">
                            Hey, I'm{' '}
                            <span className="hero-name-gradient">Yash Verma</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="hero-role">
                            <strong>UI / UX Designer</strong> &amp; Frontend Developer
                        </motion.p>

                        <motion.div variants={itemVariants} className="hero-divider" />

                        <motion.p variants={itemVariants} className="hero-desc">
                            With over {exp} years crafting user-centric digital products, I turn complex
                            problems into intuitive, elegant designs. My research-backed process ensures
                            every pixel is purposeful — and technically feasible.
                        </motion.p>

                        <motion.div variants={itemVariants} className="hero-stats">
                            <div className="stat-box">
                                <div className="stat-val">{exp}+</div>
                                <div className="stat-lbl">Yrs Experience</div>
                            </div>
                            <div className="stat-box">
                                <div className="stat-val">6+</div>
                                <div className="stat-lbl">Projects</div>
                            </div>
                            <div className="stat-box">
                                <div className="stat-val">4</div>
                                <div className="stat-lbl">Design Tools</div>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="hero-actions">
                            <a href={myResume} download="Yash_Verma_Resume.pdf" className="btn-primary">
                                Download Resume <Download size={16} strokeWidth={2.5} />
                            </a>
                            <a href="#projects" className="btn-outline">
                                View Work <ArrowRight size={16} strokeWidth={2.5} />
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* ── Right: Image ── */}
                    <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="hero-image-col"
                        style={{ opacity: 1, transform: "none", animation: "none" }} // Override old CSS classes
                    >
                        <div className="img-frame">
                            <div className="hero-img-mask">
                                <img src={Profile} alt="Yash Verma" className="hero-img" />
                            </div>
                            <div className="exp-card">
                                <div className="exp-num">{exp}<span>YRS</span></div>
                                <div className="exp-label">of experience</div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </section>
        </>
    );
}
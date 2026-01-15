import React, { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import Profile from '../assets/Profile.jpg';
import "../Style/About.css";
import myResume from '../assets/Resume/Resume.pdf';

export default function About() {
    const textSectionRef = useRef(null);
    const imageSectionRef = useRef(null);
    const imageContainerRef = useRef(null);
    const [textVisible, setTextVisible] = useState(false);
    const [imageVisible, setImageVisible] = useState(false);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    // --- Dynamic Experience Calculation ---
    const calculateExperience = () => {
        const startDate = new Date('2024-09-01'); // Aapki joining date
        const today = new Date();

        // Mahino ka fark nikalne ke liye
        const totalMonths = (today.getFullYear() - startDate.getFullYear()) * 12 + (today.getMonth() - startDate.getMonth());

        // Isse 1.3, 1.4 jaisa format milega
        const years = (totalMonths / 12).toFixed(1);
        return years;
    };

    const experienceYears = calculateExperience();
    // --------------------------------------

    // --- 3D Parallax Tilt Effect ---
    const handleMouseMove = (e) => {
        if (!imageContainerRef.current) return;

        const card = imageContainerRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // -10 to 10 degrees
        const rotateY = ((x - centerX) / centerX) * 10;  // -10 to 10 degrees

        setTilt({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
    };

    const handleMouseEnter = () => {
        // Optional: can add entry animation here if needed
    };
    // ---------------------------------

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        if (entry.target === textSectionRef.current) {
                            setTextVisible(true);
                        } else if (entry.target === imageSectionRef.current) {
                            setImageVisible(true);
                        }
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        if (textSectionRef.current) observer.observe(textSectionRef.current);
        if (imageSectionRef.current) observer.observe(imageSectionRef.current);

        return () => {
            if (textSectionRef.current) observer.unobserve(textSectionRef.current);
            if (imageSectionRef.current) observer.unobserve(imageSectionRef.current);
        };
    }, []);

    return (
        <>
            <div id="about" className="about-section">
                {/* content */}
            </div>
            <div className="About">
                <div className="about-wrapper">

                    {/* Left Side: Text */}
                    <div ref={textSectionRef} className={`text-section ${textVisible ? 'visible' : ''}`}>
                        <h1 className="greeting">
                            <span className="hand-icon">👋</span> Hey there! I'm Yash
                        </h1>

                        <h2 className="profession">
                            I am, <span className="highlight-blue">UI \ UX Designer</span>
                        </h2>

                        <div className="description">
                            <p>
                                {/* Experience ab yahan dynamic hai */}
                                With over {experienceYears} years of experience in crafting user-centric digital products,
                                I specialize in turning complex problems into intuitive and elegant designs.
                                My work focuses on understanding user behavior to create seamless interfaces
                                that balance functionality with aesthetics.
                            </p>
                            <p>
                                I bridge the gap between business goals and user needs through a research-backed
                                approach. Additionally, my background in frontend development (React) allows
                                me to ensure that my designs are not only visually stunning but also technically
                                feasible and high-performing.
                            </p>
                        </div>

                        <a
                            href={myResume}
                            download="Yash_Verma_Resume.pdf"
                            className="resume-btn"
                            style={{
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            DOWNLOAD RESUME
                            <Download size={20} strokeWidth={2.5} />
                        </a>
                    </div>

                    {/* Right Side: Image */}
                    <div ref={imageSectionRef} className={`image-section ${imageVisible ? 'visible' : ''}`}>
                        <div className="image-wrapper">
                            <div
                                ref={imageContainerRef}
                                className="image-container"
                                onMouseMove={handleMouseMove}
                                onMouseLeave={handleMouseLeave}
                                onMouseEnter={handleMouseEnter}
                                style={{
                                    transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1, 1, 1)`,
                                    transition: 'transform 0.1s ease-out'
                                }}
                            >
                                <img
                                    src={Profile}
                                    alt="Yash Profile"
                                    className="profile-img"
                                />
                            </div>
                            <div className="floating-badge">
                                <p className="badge-number">
                                    {experienceYears} <span className="years-label">YEARS</span>
                                </p>
                                <p className="badge-text">of experience</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
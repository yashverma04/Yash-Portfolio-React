import React, { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import Profile from '../assets/Profile.jpg';
import "../Style/About.css";
import myResume from '../assets/Resume/Resume.pdf';

export default function About() {
    const textSectionRef = useRef(null);
    const imageSectionRef = useRef(null);
    const [textVisible, setTextVisible] = useState(false);
    const [imageVisible, setImageVisible] = useState(false);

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
                                My work revolves around understanding user needs, creating
                                seamless interfaces, and delivering designs that balance
                                functionality with aesthetics. Whether it's wireframes, prototypes, or
                                final visual designs, I aim to create solutions that enhance usability
                                and leave a lasting impressions.
                            </p>
                            <p>
                                I'm experienced working individually as well as working with a team
                                to brainstorm and whiteboard concepts. I can create wireframes at
                                varying levels of fidelity, and enjoy prototyping ideas. Also, I
                                confidently use the skills from my previous profession of being a
                                Legal Parliamentary Reporter, such as Stenography for note-taking
                                during or after a user interviews to compile and organise the
                                Qualitative Research data.
                            </p>
                        </div>

                        <a
                            href={myResume}
                            download="MyResume.pdf"    // Download hone par ye naam aayega
                            className="resume-btn"     // Aapki purani styling yahan apply hogi
                            style={{
                                textDecoration: 'none',
                                display: 'inline-flex',  // Icon aur text ko align karne ke liye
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
                        <img
                            src={Profile}
                            alt="Yash Profile"
                            className="profile-img"
                        />
                    </div>

                </div>
            </div>
        </>
    );
}
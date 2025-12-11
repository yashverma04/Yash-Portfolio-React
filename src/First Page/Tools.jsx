import React, { useEffect, useRef, useState } from 'react';
import "../Style/Tools.css";
import Figma from '../assets/Figma Icon.png';
import AdobeIllustrator from '../assets/Adobe_Illustrator_CC_icon.svg.png';
import AdobePhotoshop from '../assets/PS icon.png';
import Xd from '../assets/Adobe XD.png';

// 1. ToolCard with scroll animation
const ToolCard = ({ image, name, isVisible }) => {
    return (
        <div className={`tool-card ${isVisible ? 'visible' : ''}`}>
            <div className="tool-icon-wrapper">
                <img
                    src={image}
                    alt={name}
                    className="tool-icon"
                />
            </div>
            <h3 className="tool-name">{name}</h3>
        </div>
    );
};

// 2. Main component with scroll animation
export const Tools = () => {
    const titleRef = useRef(null);
    const cardsRef = useRef([]);
    const [titleVisible, setTitleVisible] = useState(false);
    const [cardsVisible, setCardsVisible] = useState([false, false, false, false]);

    const tools = [
        { id: 1, name: 'Figma', image: Figma },
        { id: 2, name: 'Illustrator', image: AdobeIllustrator },
        { id: 3, name: 'Photoshop', image: AdobePhotoshop },
        { id: 4, name: 'Adobe Xd', image: Xd }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        if (entry.target === titleRef.current) {
                            setTitleVisible(true);
                        } else {
                            const cardIndex = cardsRef.current.indexOf(entry.target);
                            if (cardIndex !== -1) {
                                setCardsVisible(prev => {
                                    const newVisible = [...prev];
                                    newVisible[cardIndex] = true;
                                    return newVisible;
                                });
                            }
                        }
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        if (titleRef.current) observer.observe(titleRef.current);
        cardsRef.current.forEach(card => {
            if (card) observer.observe(card);
        });

        return () => {
            if (titleRef.current) observer.unobserve(titleRef.current);
            cardsRef.current.forEach(card => {
                if (card) observer.unobserve(card);
            });
        };
    }, []);

    return (
        <>
            <div id="tools" className="tools-section">
                <h2 ref={titleRef} className={`tools-title ${titleVisible ? 'visible' : ''}`}>Tools</h2>
                
                <div className="tools-grid">
                    {tools.map((tool, index) => (
                        <div
                            key={tool.id}
                            ref={el => cardsRef.current[index] = el}
                        >
                            <ToolCard image={tool.image} name={tool.name} isVisible={cardsVisible[index]} />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Tools;
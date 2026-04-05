import React from 'react';
import { motion } from 'framer-motion';
import "../Style/Tools.css";
import Figma from '../assets/Figma Icon.png';
import AdobeIllustrator from '../assets/Adobe_Illustrator_CC_icon.svg.png';
import AdobePhotoshop from '../assets/PS icon.png';
import Xd from '../assets/Adobe XD.png';

const tools = [
    { name: 'Figma',        image: Figma            },
    { name: 'Illustrator',  image: AdobeIllustrator },
    { name: 'Photoshop',    image: AdobePhotoshop   },
    { name: 'Adobe XD',     image: Xd               },
];

const Pill = ({ name, image }) => (
    <div className="tool-pill">
        <img src={image} alt={name} />
        <span>{name}</span>
    </div>
);

// Duplicate track for seamless loop
const Track = ({ reversed }) => (
    <div className={`marquee-track ${reversed ? 'reverse' : ''}`}>
        {[...tools, ...tools, ...tools, ...tools].map((t, i) => <Pill key={i} name={t.name} image={t.image} />)}
    </div>
);

export const Tools = () => (
    <div id="tools" className="tools-wrap">
        <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.2 }}
            variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
        >
            <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } }} className="tools-tag">My Toolkit</motion.span>
            <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } }} className="tools-heading">
                Design <em>Tools</em> I Use
            </motion.h2>
            <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } }} className="tools-sub">The software that powers my creative process</motion.p>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="marquee-outer"
        >
            <div className="marquee-row"><Track /></div>
            <div className="marquee-row"><Track reversed /></div>
        </motion.div>
    </div>
);

export default Tools;

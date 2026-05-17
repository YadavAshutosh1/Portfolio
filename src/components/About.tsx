import React from 'react';
import { motion } from 'framer-motion';
import './About.css';
import ShinyText from './ShinyText';

const highlights = [
  'Strong foundation in MERN stack development',
  'Focus on clean layouts, reusable components, and API-driven features',
  'Comfortable turning ideas into responsive, production-ready products',
];

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="about-bg-glow"></div>
      <div className="container">
        <div className="section-label-wrapper">
          <div className="section-badge">
            <span className="badge-dot"></span>
            ABOUT ME
          </div>
        </div>
        
        <div className="about-heading-wrapper">
          <motion.div 
            className="heading-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="heading-box-border"></div>
            <motion.h2 
              className="about-heading"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              Developer mindset with a <span className="text-gradient">product-focused approach.</span>
            </motion.h2>
          </motion.div>
        </div>

        <div className="about-grid">
          <motion.div 
            className="about-bio-side"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="bio-card">
              <div className="bio-card-border"></div>
              <div className="bio-content">
                <p>
                  I'm <strong>Ashutosh Yadav</strong>, a full stack developer. 
                  I enjoy building web applications that are not only functional, 
                  but also intuitive, responsive, and ready to present professionally.
                </p>
                <p>
                  My work is centered around React, JavaScript, Node.js, NestJS,
                  and TypeScript. I like solving real problems through practical
                  interfaces, reusable components, and thoughtful user flows.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="about-highlights-side"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="highlight-tags">
              {highlights.map((item, i) => (
                <motion.span 
                  key={i} 
                  className="highlight-tag"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <span className="highlight-icon">✦</span>
                  <span className="highlight-text">{item}</span>
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

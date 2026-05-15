import React from 'react';
import { motion } from 'framer-motion';
import './About.css';
import ProfileCard from './ProfileCard';
import ShinyText from './ShinyText';

const highlights = [
  'Strong foundation in MERN stack development',
  'Focus on clean layouts, reusable components, and API-driven features',
  'Comfortable turning ideas into responsive, production-ready products',
];

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-label-wrapper">
          <ShinyText
            text="✨ ABOUT ME"
            speed={2}
            className="section-label shiny-label"
          />
        </div>
        
        <motion.h2 
          className="about-heading"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="split-line-mask">
            <motion.span 
              className="split-line-inner"
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Developer mindset with a
            </motion.span>
          </span>
          <span className="split-line-mask">
            <motion.span 
              className="split-line-inner"
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              product-focused approach.
            </motion.span>
          </span>
        </motion.h2>

        <div className="about-grid">
          <motion.div 
            className="about-card about-text-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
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

            <div className="highlight-tags">
              {highlights.map((item, i) => (
                <motion.span 
                  key={i} 
                  className="highlight-tag"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div 
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <ProfileCard
              name="Ashutosh Yadav"
              title="Full Stack Developer"
              avatarUrl="/hero_portrait.png"
              iconUrl="/iconpattern.svg"
              showUserInfo={false}
              enableTilt={true}
              behindGlowEnabled={true}
              behindGlowColor="rgba(125, 190, 255, 0.67)"
              innerGradient="linear-gradient(145deg, #2a3143 0%, #0f1423 100%)"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

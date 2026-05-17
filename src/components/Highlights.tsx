import React from 'react';
import { motion } from 'framer-motion';
import './Highlights.css';

const stats = [
  {
    icon: '🚀',
    title: '3+ YEARS CODING',
    subtitle: 'EXPERIENCE',
    stat: '3+ ACHIEVED',
    delay: 0.1
  },
  {
    icon: '💻',
    title: 'MERN STACK',
    subtitle: 'SPECIALIST',
    stat: '20+ ACHIEVED',
    delay: 0.2
  },
  {
    icon: '✨',
    title: 'CLEAN CODE',
    subtitle: 'MAINTAINABLE',
    stat: '100% ACHIEVED',
    delay: 0.3
  },
  {
    icon: '🎯',
    title: 'HAPPY SUCCESS',
    subtitle: 'GLOBAL CLIENTS',
    stat: '50+ ACHIEVED',
    delay: 0.4
  }
];

const Highlights = () => {
  return (
    <section className="highlights-section">
      <div className="highlights-container">
        <div className="highlights-grid">
          {stats.map((item, index) => (
            <motion.div 
              key={index}
              className="h-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: item.delay }}
            >
              {/* Animated Border Line */}
              <div className="h-border-animation"></div>
              
              <div className="h-card-inner">
                <div className="h-card-content">
                  <div className="h-icon-wrapper">
                    <span className="h-icon">{item.icon}</span>
                  </div>
                  <h3 className="h-title">{item.title}</h3>
                  <p className="h-subtitle">{item.subtitle}</p>
                  <div className="h-stat">{item.stat}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;

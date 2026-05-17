import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import ShinyText from './ShinyText';
import { projectsData } from '../data/projectsData';
import './Projects.css';

const Projects = () => {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-label-wrapper">
          <div className="section-badge">
            <span className="badge-dot"></span>
            MY WORK
          </div>
        </div>
        <motion.div 
          className="heading-box"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="heading-box-border"></div>
          <motion.h2 
            className="projects-heading"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Selected projects & <span style={{ color: '#a3e635' }}>case studies.</span>
          </motion.h2>
        </motion.div>
        
        {/* Swipe Hint for Mobile */}
        <div className="swipe-hint">
          <span className="swipe-text">SWIPE TO VIEW</span>
          <motion.span 
            className="swipe-icon"
            animate={{ x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            →
          </motion.span>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              className="p-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Thumbnail */}
              <Link to={`/project/${project.id}`} className="p-card-thumb">
                <img src={project.image} alt={project.title} />
                <div className="p-card-overlay">
                  <span className="p-view-pill">
                    View Details <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>

              {/* Info */}
              <div className="p-card-body">
                <div className="p-card-top">
                  <span className="p-card-icon">{project.icon}</span>
                  <span className="p-card-year">{project.year}</span>
                </div>
                <h3 className="p-card-title">{project.title}</h3>
                <p className="p-card-desc">{project.desc}</p>
                
                <div className="p-card-tags">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="p-card-tag">{tag}</span>
                  ))}
                </div>

                <div className="p-card-actions">
                  <Link to={`/project/${project.id}`} className="p-card-link">
                    Case Study <ArrowUpRight size={14} />
                  </Link>
                  {project.link !== '#' && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-card-live">
                      <ExternalLink size={14} /> Live
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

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
          <ShinyText
            text="✨ MY WORK"
            speed={2}
            className="section-label shiny-label"
          />
        </div>
        
        <motion.h2 
          className="projects-heading"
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
              Selected projects &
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
              case studies.
            </motion.span>
          </span>
        </motion.h2>
        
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
                {project.image ? (
                  <img src={project.image} alt={project.title}
                    onError={(e) => {
                      const t = e.currentTarget;
                      t.style.display = 'none';
                      const placeholder = t.nextElementSibling as HTMLElement;
                      if (placeholder) placeholder.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div
                  className="p-thumb-placeholder"
                  style={{ display: project.image ? 'none' : 'flex' }}
                >
                  <span className="icon">{project.icon}</span>
                  <span>~ {project.id}</span>
                </div>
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

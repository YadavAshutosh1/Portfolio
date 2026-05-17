import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';
import ShinyText from './ShinyText';
import SpotlightCard from './SpotlightCard';
import './ProjectDetails.css';

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);

  const projectIndex = projectsData.findIndex(p => p.id === id);
  const project = projectsData[projectIndex];
  const prevProject = projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveSlide(0);
  }, [id]);

  if (!project) {
    return (
      <div className="error-container">
        <h2>Project not found</h2>
        <Link to="/" className="back-btn">Back to Home</Link>
      </div>
    );
  }

  return (
    <motion.div
      className="pd-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="pd-wrapper">

        {/* ── Top Navigation ── */}
        <div className="pd-top-nav">
          {projectIndex === 0 ? (
            <Link to="/" className="pd-nav-btn">
              <ArrowLeft size={16} /> Back to Portfolio
            </Link>
          ) : (
            <Link to={`/project/${prevProject.id}`} className="pd-nav-btn">
              <ArrowLeft size={16} /> Previous Project
            </Link>
          )}

          {projectIndex === projectsData.length - 1 ? (
            <Link to="/" className="pd-nav-btn primary">
              Back to Portfolio <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to={`/project/${nextProject.id}`} className="pd-nav-btn primary">
              Next Project <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {/* ── Hero Section ── */}
        <SpotlightCard className="pd-hero" spotlightColor="rgba(163, 230, 53, 0.07)">
          <div className="pd-hero-left">
            <ShinyText
              text="⭐ FEATURED PROJECT"
              speed={3}
              className="pd-featured-label"
            />
            <h1 className="pd-title">
              {project.title}
              <span className="pd-title-icon">{project.icon}</span>
            </h1>
            <p className="pd-desc">{project.desc}</p>
            <div className="pd-tags">
              {project.tags.map(tag => (
                <span key={tag} className="pd-tag">{tag}</span>
              ))}
            </div>
          </div>
          <div className="pd-hero-right">
            <div className="pd-image-frame-wrapper">
              <div className="animated-border-bg-pd"></div>
              <div className="pd-hero-image">
                <img src={project.image} alt={project.title} />
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* ── Problem / Solution / Impact ── */}
        <div className="pd-psi-grid">
          {[
            { emoji: '🎯', title: 'Problem', cls: 'problem', text: project.problem },
            { emoji: '✅', title: 'Solution', cls: 'solution', text: project.solution },
            { emoji: '🌍', title: 'Real World Impact', cls: 'impact', text: project.impact },
          ].map(item => (
            <SpotlightCard
              key={item.cls}
              className="pd-psi-card"
              spotlightColor={
                item.cls === 'problem' ? 'rgba(248, 113, 113, 0.08)' :
                item.cls === 'solution' ? 'rgba(163, 230, 53, 0.08)' :
                'rgba(96, 165, 250, 0.08)'
              }
            >
              <div className="pd-psi-icon">{item.emoji}</div>
              <h3 className={`pd-psi-title ${item.cls}`}>{item.title}</h3>
              <p>{item.text}</p>
            </SpotlightCard>
          ))}
        </div>

        {/* ── Features & Tech Stack ── */}
        <div className="pd-ft-grid">
          <SpotlightCard className="pd-card" spotlightColor="rgba(163, 230, 53, 0.06)">
            <h3 className="pd-card-title">
              <ShinyText text="⭐ Key Features" speed={4} />
            </h3>
            <ul className="pd-features-list">
              {project.features.map((f, i) => (
                <li key={i}><CheckCircle2 size={16} className="check-icon" /> {f}</li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="pd-card" spotlightColor="rgba(163, 230, 53, 0.06)">
            <h3 className="pd-card-title">
              <ShinyText text="&lt;/&gt; Tech Stack" speed={4} />
            </h3>
            <div className="pd-tech-grid">
              {project.techStack.map((tech, i) => (
                <div key={i} className="pd-tech-item">
                  <span className="tech-item-icon">{tech.icon}</span>
                  <div>
                    <div className="tech-item-name">{tech.name}</div>
                    <div className="tech-item-role">{tech.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* ── Project Screenshots ── */}
        <SpotlightCard className="pd-screenshots-section" spotlightColor="rgba(163, 230, 53, 0.05)">
          <h3 className="pd-card-title">
            <ShinyText text="🖼️ Project Screenshots" speed={4} />
          </h3>
          <div className="pd-carousel">
            <button
              className="carousel-btn left"
              onClick={() => setActiveSlide(s => (s - 1 + project.screenshots.length) % project.screenshots.length)}
            >
              <ChevronLeft size={20} />
            </button>
            <div className="carousel-track">
              {project.screenshots.map((src, i) => (
                <div
                  key={i}
                  className={`carousel-slide ${i === activeSlide ? 'active' : ''}`}
                >
                  <img src={src} alt={`Screenshot ${i + 1}`} />
                </div>
              ))}
            </div>
            <button
              className="carousel-btn right"
              onClick={() => setActiveSlide(s => (s + 1) % project.screenshots.length)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="carousel-dots">
            {project.screenshots.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === activeSlide ? 'active' : ''}`}
                onClick={() => setActiveSlide(i)}
              />
            ))}
          </div>
        </SpotlightCard>

        {/* ── CTA Row ── */}
        <div className="pd-cta-row">
          <SpotlightCard className="pd-cta-btn-wrapper" spotlightColor="rgba(163, 230, 53, 0.1)">
            <a href={project.link} target="_blank" rel="noreferrer" className="pd-cta-btn">
              <ExternalLink size={22} />
              <span>
                <strong>Live Demo</strong>
                <small>View Live Project</small>
              </span>
            </a>
          </SpotlightCard>
          <SpotlightCard className="pd-cta-btn-wrapper" spotlightColor="rgba(163, 230, 53, 0.1)">
            <a href={project.github} target="_blank" rel="noreferrer" className="pd-cta-btn">
              <Github size={22} />
              <span>
                <strong>GitHub Repository</strong>
                <small>View Source Code</small>
              </span>
            </a>
          </SpotlightCard>
        </div>

        <p className="pd-footer-note">💡 This project is built with passion and best practices 💜</p>
      </div>
    </motion.div>
  );
};

export default ProjectDetails;

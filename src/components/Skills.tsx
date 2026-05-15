import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiReact, SiNextdotjs, SiAngular, SiRedux, SiNodedotjs, SiExpress,
  SiMysql, SiMongodb, SiPostgresql, SiCypress, SiDocker, SiFirebase,
  SiGreensock, SiFramer, SiFigma, SiTailwindcss
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import LogoLoop from './LogoLoop';
import ShinyText from './ShinyText';
import './Skills.css';

const frontendLogos = [
  { node: <div className="skill-pill"><SiReact color="#61DAFB" /> React.js</div> },
  { node: <div className="skill-pill"><SiNextdotjs color="var(--text-dark)" /> Next.js</div> },
  { node: <div className="skill-pill"><SiAngular color="#DD0031" /> Angular</div> },
  { node: <div className="skill-pill"><SiRedux color="#764ABC" /> Redux</div> },
  { node: <div className="skill-pill"><SiGreensock color="#88CE02" /> GSAP</div> },
  { node: <div className="skill-pill"><SiFramer color="#0055FF" /> Framer Motion</div> },
  { node: <div className="skill-pill"><SiFigma color="#F24E1E" /> Figma</div> },
  { node: <div className="skill-pill"><SiTailwindcss color="#06B6D4" /> Tailwind CSS</div> }
];

const backendLogos = [
  { node: <div className="skill-pill"><SiNodedotjs color="#339933" /> Node.js</div> },
  { node: <div className="skill-pill"><SiExpress color="var(--text-dark)" /> Express.js</div> },
  { node: <div className="skill-pill"><SiMysql color="#4479A1" /> MySQL</div> },
  { node: <div className="skill-pill"><SiMongodb color="#47A248" /> MongoDB</div> },
  { node: <div className="skill-pill"><SiPostgresql color="#4169E1" /> PostgreSQL</div> },
  { node: <div className="skill-pill"><SiCypress color="#17202C" /> Cypress</div> },
  { node: <div className="skill-pill"><SiDocker color="#2496ED" /> Docker</div> },
  { node: <div className="skill-pill"><SiFirebase color="#FFCA28" /> Firebase</div> },
  { node: <div className="skill-pill"><FaAws color="#232F3E" /> AWS</div> }
];

const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <div className="container skills-header-container">
        <div className="section-label-wrapper">
          <ShinyText
            text="✨ TECHNOLOGIES & TOOLS"
            speed={2}
            className="section-label shiny-label"
          />
        </div>
        
        <motion.h2 
          className="skills-heading"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-0.04em' }}
        >
          <span className="split-line-mask">
            <motion.span 
              className="split-line-inner"
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              My digital
            </motion.span>
          </span>
          <span className="split-line-mask">
            <motion.span 
              className="split-line-inner"
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ color: 'var(--accent-primary)' }}
            >
              toolkit.
            </motion.span>
          </span>
        </motion.h2>
      </div>

      <div className="skills-marquee-container" style={{ display: 'flex', flexDirection: 'column', gap: '30px', overflow: 'hidden', paddingBottom: '80px' }}>
        <LogoLoop
          logos={frontendLogos}
          speed={60}
          direction="left"
          gap={30}
          pauseOnHover={true}
          fadeOut={true}
          fadeOutColor="transparent"
        />
        
        <LogoLoop
          logos={backendLogos}
          speed={60}
          direction="right"
          gap={30}
          pauseOnHover={true}
          fadeOut={true}
          fadeOutColor="transparent"
        />
      </div>
    </section>
  );
};

export default Skills;

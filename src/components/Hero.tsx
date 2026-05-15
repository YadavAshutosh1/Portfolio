import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import './Hero.css';
import { Download } from 'lucide-react';
import Magnetic from './Magnetic';

/* ─── CountUp ─────────────────────────────────────── */
interface CountUpProps { target: number; suffix?: string; duration?: number; }
const CountUp: React.FC<CountUpProps> = ({ target, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ─── SplitReveal ─────────────────────────────────── */
interface SplitRevealProps {
  lines: Array<React.ReactNode>;
  delay?: number;        // base delay before first line
  stagger?: number;      // gap between each line
}

// Each line is masked by overflow:hidden — inner div slides up
const lineVariants: Variants = {
  hidden: { y: '110%', rotateX: 15, opacity: 0 },
  visible: (i: number) => ({
    y: '0%',
    rotateX: 0,
    opacity: 1,
    transition: {
      duration: 0.9,
      delay: i,
      ease: [0.16, 1, 0.3, 1],   // expo-out — premium feel
    },
  }),
};

const SplitReveal: React.FC<SplitRevealProps> = ({
  lines,
  delay = 0.35,
  stagger = 0.12,
}) => (
  <h1 className="hero-title" style={{ perspective: '800px' }}>
    {lines.map((line, i) => (
      <span key={i} className="split-line-mask">
        <motion.span
          className="split-line-inner"
          variants={lineVariants}
          custom={delay + i * stagger}
          initial="hidden"
          animate="visible"
        >
          {line}
        </motion.span>
      </span>
    ))}
  </h1>
);

/* ─── Hero ────────────────────────────────────────── */
const Hero = () => {
  const titleLines = [
    'Crafting seamless',
    'web experiences with',
    <><span className="accent-text">modern full‑stack</span></>,
    'development.',
  ];

  return (
    <section className="hero section" id="home">
      <div className="container hero-container">

        {/* Badge */}
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="badge-dot" />
          Available for freelance work
        </motion.div>

        {/* Split-reveal title */}
        <SplitReveal lines={titleLines} delay={0.3} stagger={0.11} />

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          I'm Ashutosh Yadav, a full‑stack developer focused on React, NestJS,
          Node.js, and building clean, performant web applications that make an impact.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Magnetic strength={0.35}>
            <a href="#projects" className="btn btn-primary">View Projects</a>
          </Magnetic>
          <Magnetic strength={0.35}>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </Magnetic>
          <Magnetic strength={0.35}>
            <a href="/Ashutosh_Yadav_Resume.pdf" download className="btn btn-resume">
              <Download size={18} /> Download CV
            </a>
          </Magnetic>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="stat">
            <span className="stat-number"><CountUp target={3} suffix="+" /></span>
            <span className="stat-label">Projects Built</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number"><CountUp target={10} suffix="+" /></span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number"><CountUp target={1} suffix="+" /></span>
            <span className="stat-label">Year Learning</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;

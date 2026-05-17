import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import './Hero.css';
import { Download } from 'lucide-react';
import { FaLinkedin, FaGithub, FaInstagram, FaTwitter, FaReact, FaNodeJs, FaJs, FaPython } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiNestjs } from 'react-icons/si';
import { FiArrowUpRight } from 'react-icons/fi';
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
  <h1 className="hero-title" style={{ perspective: '1200px' }}>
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

/* ─── RotatingText ────────────────────────────────── */
const RotatingText = () => {
  const words = ['full‑stack', 'React.js', 'Node.js', 'NestJS', 'Next.js'];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="rotating-text-wrapper">
      <motion.span
        key={index}
        className="accent-text text-gradient"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {words[index]}
      </motion.span>
    </span>
  );
};



/* ─── Hero ────────────────────────────────────────── */
const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  const titleLines = useMemo(() => [
    'Crafting',
    'seamless web',
    <>experiences with <RotatingText /></>,
  ], []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="hero section" id="home" ref={heroRef}>
      {/* High-Tech Background Effects */}
      <div className="hero-background-effects">
        <div className="bg-ring bg-ring-1" />
        <div className="bg-ring bg-ring-2" />
        <div className="bg-ring bg-ring-3" />
        <div className="bg-stars" />
      </div>

      {/* Background Orbs & Spotlight */}
      <div className="hero-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
      </div>
      <div 
        className="hero-spotlight" 
        style={{ 
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(163, 230, 53, 0.03), transparent 80%)` 
        }} 
      />

      <div className="container hero-grid">
        <div className="hero-content">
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
            Node.js, and building clean, performant web applications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Magnetic strength={0.35}>
              <a href="#projects" className="btn btn-primary">View Projects <FiArrowUpRight /></a>
            </Magnetic>
            <Magnetic strength={0.35}>
              <a href="/Ashutosh_Yadav_Resume.pdf" download className="btn btn-resume">
                <Download size={18} /> Resume
              </a>
            </Magnetic>
          </motion.div>

          {/* Social Links above Stats */}
          <motion.div 
            className="hero-socials"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <a href="https://github.com/yadavashutosh1" target="_blank" className="s-chip github"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/ashutosh-yadav-1668612a1/" target="_blank" className="s-chip linkedin"><FaLinkedin /></a>
            <a href="#" className="s-chip twitter"><FaTwitter /></a>
            <a href="#" className="s-chip instagram"><FaInstagram /></a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <div className="stat">
              <span className="stat-number"><CountUp target={3} suffix="+" /></span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number"><CountUp target={10} suffix="+" /></span>
              <span className="stat-label">Skills</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Background Waves */}
          <div className="hero-waves">
            <svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 400C100 234.315 234.315 100 400 100" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="4 4" />
              <path d="M700 400C700 565.685 565.685 700 400 700" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="4 4" />
            </svg>
          </div>

          <div className="visual-wrapper">
            <div className="animated-border-container profile-image-container">
              {/* Floating Tech Icons */}
              <div className="floating-icons">
                <motion.div className="f-icon f-react" animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><FaReact /></motion.div>
                <motion.div className="f-icon f-node" animate={{ y: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><FaNodeJs /></motion.div>
                <motion.div className="f-icon f-next" animate={{ x: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}><SiNextdotjs /></motion.div>
                <motion.div className="f-icon f-nest" animate={{ x: [0, -12, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}><SiNestjs /></motion.div>
              </div>

              {/* Orbital Rings & Particles */}
              <div className="orbit-rings-system">
                <div className="orbit-ring ring-main">
                  <motion.div 
                    className="dot-container"
                    animate={{ rotate: 360 }} 
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="orbit-dot dot-1" />
                  </motion.div>
                </div>
                <div className="orbit-ring ring-dashed">
                  <motion.div 
                    className="dot-container"
                    animate={{ rotate: -360 }} 
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="orbit-dot dot-2" />
                  </motion.div>
                </div>
                <div className="ring-glow-aura"></div>
              </div>
              
              <div className="animated-border-bg"></div>
              <div className="professional-image-wrapper">
                <img src="/hero_portrait.png" alt="Ashutosh Yadav" className="professional-profile-img" />
                <div className="inner-glow-overlay"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

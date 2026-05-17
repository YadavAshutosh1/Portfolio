import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Squares from './components/Squares';
import Highlights from './components/Highlights';
import ProjectDetails from './components/ProjectDetails';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import './App.css';

const HomePage = () => (
  <main>
    <Hero />
    <Highlights />
    <About />
    <Skills />
    <Projects />
    <Contact />
    <Footer />
  </main>
);

function App() {
  const location = useLocation();

  return (
    <div className="app">
      <CustomCursor />
      <Squares />
      <div className="app-content">
        <ScrollProgress />
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route 
              path="/" 
              element={
                <PageWrapper>
                  <HomePage />
                </PageWrapper>
              } 
            />
            <Route 
              path="/project/:id" 
              element={
                <PageWrapper>
                  <ProjectDetails />
                </PageWrapper>
              } 
            />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Simple wrapper for page transitions
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export default App;

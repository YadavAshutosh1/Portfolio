import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import { FiMail, FiSend, FiUser, FiMessageSquare, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { ChevronDown } from 'lucide-react';
import ShinyText from './ShinyText';
import './Contact.css';

const faqs = [
  {
    id: '01',
    question: 'What is your current role?',
    answer: 'I am currently working as a Full Stack Developer, specializing in the MERN stack and modern frontend frameworks like React and Next.js.'
  },
  {
    id: '02',
    question: 'How much does it cost for a high performing website?',
    answer: 'The cost varies depending on the scope, features, and timeline of the project. Please reach out to discuss your specific requirements.'
  },
  {
    id: '03',
    question: 'How long will the work take from start to finish?',
    answer: 'A standard landing page or portfolio takes about 1-2 weeks, while a full-stack application can take 4-8 weeks depending on complexity.'
  },
  {
    id: '04',
    question: 'Are you available to join as full time?',
    answer: 'Yes, I am open to full-time opportunities that align with my skills and career goals.'
  }
];

const socialLinks = [
  { icon: <FaLinkedin size={18} />, href: 'https://www.linkedin.com/in/ashutosh-yadav-1668612a1/', label: 'LinkedIn', color: '#0077B5' },
  { icon: <FaGithub size={18} />, href: 'https://github.com/yadavashutosh1', label: 'GitHub', color: '#fff' },
  { icon: <FaInstagram size={18} />, href: 'https://www.instagram.com/ashutoshyadav22940/', label: 'Instagram', color: '#E4405F' },
  { icon: <FiMail size={18} />, href: 'mailto:aadiyadav907979@gmail.com', label: 'Email', color: '#a3e635' },
];

const Contact = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    formData.append('access_key', '15199755-dabf-4cd9-8079-f030988d4da1');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus('success');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      }
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        
        {/* ── Heading Area ── */}
        <motion.div 
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label-wrapper">
            <ShinyText
              text="✨ GET IN TOUCH"
              speed={2}
              className="section-label shiny-label"
            />
          </div>
          <h2 className="contact-main-heading">
            Let's build something<br />
            <span className="accent-gradient">extraordinary</span> together.
          </h2>
          <p className="contact-sub">
            Have a project in mind or want to collaborate? Drop me a message below 
            and I'll get back to you within 24 hours.
          </p>
        </motion.div>

        {/* ── Main Contact Grid ── */}
        <div className="contact-grid-new">
          
          {/* Left: The Form Card */}
          <motion.div 
            className="contact-form-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group-new">
                  <div className="input-icon-wrapper">
                    <FiUser className="input-icon" />
                    <input type="text" name="name" required placeholder="Your Name" />
                  </div>
                </div>
                <div className="form-group-new">
                  <div className="input-icon-wrapper">
                    <FiMail className="input-icon" />
                    <input type="email" name="email" required placeholder="Email Address" />
                  </div>
                </div>
              </div>
              
              <div className="form-group-new">
                <div className="input-icon-wrapper textarea-wrapper">
                  <FiMessageSquare className="input-icon textarea-icon" />
                  <textarea name="message" required rows={6} placeholder="Tell me about your project, goals, and timeline..."></textarea>
                </div>
              </div>
              
              <div className="form-actions">
                <button 
                  type="submit" 
                  className={`submit-btn-new ${formStatus}`}
                  disabled={formStatus === 'submitting'}
                >
                  <span className="btn-text">
                    {formStatus === 'submitting' ? 'Sending...' : 
                     formStatus === 'success' ? 'Message Sent! ✓' :
                     formStatus === 'error' ? 'Try Again' : 'Send Message'}
                  </span>
                  <span className="btn-icon">
                    <FiSend size={18} />
                  </span>
                </button>
              </div>

              <AnimatePresence>
                {formStatus === 'success' && (
                  <motion.div 
                    className="form-toast success"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <span className="toast-icon">🎉</span>
                    <span>Message sent! I'll get back to you soon.</span>
                  </motion.div>
                )}
                {formStatus === 'error' && (
                  <motion.div 
                    className="form-toast error"
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <span className="toast-icon">⚠️</span>
                    <span>Something went wrong. Try again or email me directly.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* Right: Quick Connect & Socials */}
          <div className="contact-sidebar">
            {/* Info Card */}
            <motion.div 
              className="info-card-new"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="info-card-glow"></div>
              <div className="info-header">
                <div className="info-avatar">
                  <div className="avatar-initials">AY</div>
                  <span className="avatar-status"></span>
                </div>
                <div>
                  <h4 className="info-name">Ashutosh Yadav</h4>
                  <p className="info-role">Full Stack Developer</p>
                </div>
              </div>
              <p className="info-bio">
                Open to freelance projects, full-time roles, and exciting collaborations. 
                Let's create something amazing!
              </p>
              <div className="info-meta">
                <span className="info-meta-badge">⚡ Replies within 24h</span>
                <span className="info-meta-badge">🕐 IST (UTC+5:30)</span>
              </div>
              <div className="info-divider"></div>
              <div className="social-grid">
                {socialLinks.map((link, i) => (
                  <motion.a 
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-chip"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="social-icon" style={{ color: link.color }}>{link.icon}</span>
                    <span className="social-label">{link.label}</span>
                    <FiArrowUpRight size={12} className="social-arrow" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick CTA */}
            <motion.a 
              href="https://wa.me/917850007661" 
              target="_blank"
              className="whatsapp-cta"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <span className="wa-emoji">💬</span>
              <div>
                <strong>Prefer WhatsApp?</strong>
                <span>Chat with me directly →</span>
              </div>
            </motion.a>

            {/* Resume Download */}
            <motion.a
              href="/Ashutosh_Yadav_Resume.pdf"
              download
              className="resume-cta"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <span className="wa-emoji"><FiDownload size={20} /></span>
              <div>
                <strong>Download Resume</strong>
                <span>View my full CV →</span>
              </div>
            </motion.a>
          </div>
        </div>

        {/* ── FAQ Section ── */}
        <motion.div 
          className="faq-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="faq-header-area">
            <ShinyText
              text="✨ FAQS"
              speed={2}
              className="section-label shiny-label"
            />
            <h3 className="faq-heading">Frequently asked questions</h3>
          </div>

          <div className="faq-grid">
            {faqs.map((faq) => (
              <motion.div 
                key={faq.id} 
                className={`faq-card-new ${openId === faq.id ? 'open' : ''}`}
                onClick={() => toggleFaq(faq.id)}
                layout
              >
                <div className="faq-q">
                  <div className="faq-num">{faq.id}</div>
                  <span className="faq-question">{faq.question}</span>
                  <motion.div
                    className="faq-chevron"
                    animate={{ rotate: openId === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </div>
                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div 
                      className="faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;

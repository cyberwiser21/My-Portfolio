import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { personalInfo } from '../data/portfolioData';
import { VIEWPORT_ONCE, fadeInUp, buttonTap, useCanHover } from '../animations/motionVariants';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const canHover = useCanHover();

  return (
    <motion.footer
      className="site-footer"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              <span>Tejas</span><span className="brand-highlight">Patil.</span>
            </Link>
            <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              {personalInfo.headline} — {personalInfo.tagline}
            </p>
            <div style={{ marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
              <span>📍 {personalInfo.location}</span>
              <span>•</span>
              <span style={{ color: 'var(--accent-text)', fontWeight: 500 }}>
                {personalInfo.statusBadge || 'IT Engineering Student'}
              </span>
            </div>
          </div>

          <div className="footer-links-group">
            <div className="footer-col">
              <h3>Sections</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/#about">About</Link></li>
                <li><Link to="/#skills">Skills</Link></li>
                <li><Link to="/#projects">Projects</Link></li>
                <li><Link to="/#education">Education</Link></li>
                <li><Link to="/#contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Explore</h3>
              <ul>
                <li><Link to="/projects">All Projects</Link></li>
                <li><Link to="/about">About Page</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li>
                  <a href={personalInfo.resumeUrl} download="Tejas_Patil_Resume.pdf">
                    Resume (PDF)
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Connect</h3>
              <div className="social-links">
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                  whileHover={canHover ? { y: -3, scale: 1.06 } : undefined}
                  whileTap={buttonTap}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  whileHover={canHover ? { y: -3, scale: 1.06 } : undefined}
                  whileTap={buttonTap}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </motion.a>
                <motion.a
                  href={`mailto:${personalInfo.email}`}
                  className="social-icon-btn"
                  aria-label="Send Email"
                  title="Send Email"
                  whileHover={canHover ? { y: -3, scale: 1.06 } : undefined}
                  whileTap={buttonTap}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {currentYear} {personalInfo.name}. All rights reserved.</div>
          <div>Built with React & Vite</div>
        </div>
      </div>
    </motion.footer>
  );
}

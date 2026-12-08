import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Avatar from '../components/Avatar';
import ContactForm from '../components/ContactForm';
import EducationTimeline from '../components/EducationTimeline';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import SkillsGrid from '../components/SkillsGrid';
import SpotlightCard from '../components/SpotlightCard';
import Toast from '../components/Toast';
import { useSEO } from '../hooks/useSEO';
import {
  EASE_OUT,
  VIEWPORT_ONCE,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  staggerContainer,
  staggerItem,
  buttonHover,
  buttonTap,
  useCanHover
} from '../animations/motionVariants';
import {
  personalInfo,
  aboutMe,
  projects,
  skillCategories
} from '../data/portfolioData';

const MotionLink = motion.create(Link);

export default function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const canHover = useCanHover();
  const prefersReducedMotion = useReducedMotion();

  const roles = useMemo(
    () => personalInfo.role.split('|').map((item) => item.trim()).filter(Boolean),
    []
  );

  useEffect(() => {
    if (prefersReducedMotion || roles.length <= 1) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, roles.length]);

  useSEO({
    title: `${personalInfo.name} | ${personalInfo.headline}`,
    description: personalInfo.tagline,
    keywords: 'Tejas Patil, Software Developer, Machine Learning, Deep Learning, ResNet50, Python, PHP, MySQL, Portfolio'
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = personalInfo.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2600);
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `/#${id}`);
    }
  };

  return (
    <div className="page-container home-page">
      <Toast visible={copiedEmail} message={`Copied ${personalInfo.email} to clipboard!`} />

      <div className="container">
        {/* 1. Hero Section */}
        <section id="home" className="hero-section" aria-label="Hero Introduction">
          <SpotlightCard className="hero-surface">
            <div className="hero-grid">
              {/* Left Column: 3:4 Profile Portrait */}
              <div className="hero-visual-col">
                {!prefersReducedMotion && (
                  <motion.div
                    className="hero-ambient-orb"
                    aria-hidden="true"
                    animate={{ y: [0, -8, 0], opacity: [0.45, 0.72, 0.45] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}

                <motion.div
                  className="hero-portrait-card"
                  variants={scaleIn}
                  initial="hidden"
                  animate="visible"
                  whileHover={canHover ? { y: -4, transition: { duration: 0.25, ease: EASE_OUT } } : undefined}
                >
                  {!portraitFailed ? (
                    <img
                      src={personalInfo.avatarUrl || '/Tejas_Patil.jpeg'}
                      alt={`${personalInfo.name} portrait`}
                      width={1086}
                      height={1448}
                      className="hero-portrait-img"
                      onError={() => setPortraitFailed(true)}
                      loading="eager"
                      decoding="async"
                    />
                  ) : (
                    <div className="hero-portrait-fallback">TP</div>
                  )}

                  <div className="hero-portrait-overlay">
                    <div className="hero-portrait-caption">
                      <span className="hero-portrait-name">{personalInfo.name}</span>
                      <span className="hero-portrait-stack">{personalInfo.location}</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Staggered Introduction & Primary Actions */}
              <motion.div
                className="hero-content-col"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <motion.div className="hero-meta-row" variants={staggerItem}>
                  <span className="badge">
                    <span className="badge-pulse-dot" aria-hidden="true"></span>
                    {personalInfo.name}
                  </span>
                  <div className="hero-role-rotator" aria-live="polite">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={roles[roleIndex]}
                        className="hero-location-pill"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.28, ease: EASE_OUT }}
                      >
                        {roles[roleIndex]} • {personalInfo.location}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </motion.div>

                <motion.h1 className="hero-title" variants={staggerItem}>
                  {personalInfo.headline}
                </motion.h1>

                <motion.p className="hero-tagline" variants={staggerItem}>
                  {personalInfo.tagline}
                </motion.p>

                {/* Primary CTAs */}
                <motion.div className="btn-group hero-btn-group" variants={staggerItem}>
                  <motion.a
                    href="#projects"
                    onClick={(e) => scrollToSection(e, 'projects')}
                    className="btn btn-primary"
                    whileHover={canHover ? buttonHover : undefined}
                    whileTap={buttonTap}
                  >
                    View My Projects →
                  </motion.a>
                  <motion.a
                    href={personalInfo.resumeUrl}
                    download="Tejas_Patil_Resume.pdf"
                    className="btn btn-secondary"
                    whileHover={canHover ? buttonHover : undefined}
                    whileTap={buttonTap}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Download Resume
                  </motion.a>
                </motion.div>

                {/* Social & Contact Quick Links */}
                <motion.div className="hero-social-row" variants={staggerItem}>
                  <motion.a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-social-pill"
                    aria-label="Visit Tejas Patil GitHub Profile"
                    whileHover={canHover ? { y: -2, scale: 1.03 } : undefined}
                    whileTap={buttonTap}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                    <span>GitHub ↗</span>
                  </motion.a>

                  <motion.a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-social-pill"
                    aria-label="Visit Tejas Patil LinkedIn Profile"
                    whileHover={canHover ? { y: -2, scale: 1.03 } : undefined}
                    whileTap={buttonTap}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                    <span>LinkedIn ↗</span>
                  </motion.a>

                  <motion.a
                    href={`mailto:${personalInfo.email}`}
                    className="hero-social-pill"
                    aria-label={`Email ${personalInfo.email}`}
                    whileHover={canHover ? { y: -2, scale: 1.03 } : undefined}
                    whileTap={buttonTap}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    <span>{personalInfo.email}</span>
                  </motion.a>
                </motion.div>
              </motion.div>
            </div>
          </SpotlightCard>
        </section>

        {/* 2. About Me Section (Modern Two-Column Layout) */}
        <section id="about" className="home-section" aria-label="About Me">
          <Reveal>
            <div className="section-header">
              <span className="badge">About Me</span>
              <h2 className="section-title">Aspiring Software & ML Engineer</h2>
              <p className="section-subtitle">
                Focused on turning academic foundations and curiosity into clean, practical applications.
              </p>
            </div>
          </Reveal>

          <div className="about-two-col">
            {/* Left Column: Visual Profile Card */}
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              style={{ display: 'flex' }}
            >
              <SpotlightCard className="about-visual-card" style={{ width: '100%' }}>
                <Avatar
                  src={personalInfo.avatarUrl || '/Tejas_Patil.jpeg'}
                  alt={personalInfo.name}
                  size={156}
                  loading="lazy"
                />
                <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {personalInfo.name}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--accent-text)', fontWeight: 600, marginBottom: '1rem' }}>
                    B.Tech Information Technology Student
                  </p>
                </div>

                <div className="bento-stat-grid" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Focus</div>
                    <div className="bento-stat-value">Software & AI/ML</div>
                  </div>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Location</div>
                    <div className="bento-stat-value">{personalInfo.location}</div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Right Column: Introduction & Core Interests */}
            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              style={{ display: 'flex' }}
            >
              <SpotlightCard className="about-text-card" style={{ width: '100%' }}>
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                >
                  <motion.h3
                    variants={staggerItem}
                    style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.7rem)', fontWeight: 700, marginBottom: '1.1rem', lineHeight: 1.3 }}
                  >
                    Building software across web engineering and applied machine learning.
                  </motion.h3>
                  {aboutMe.intro.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      variants={staggerItem}
                      style={{ color: 'var(--text-secondary)', lineHeight: 1.78, marginBottom: '1rem', fontSize: '0.965rem' }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </motion.div>

                <div style={{ marginTop: '1.35rem', paddingTop: '1.35rem', borderTop: '1px solid var(--border-color)' }}>
                  <div className="bento-stat-label" style={{ marginBottom: '0.75rem' }}>
                    Areas of Interest
                  </div>
                  <motion.div
                    className="skill-pills-wrap"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                  >
                    {aboutMe.interests.map((interest) => (
                      <motion.span
                        key={interest}
                        className="skill-pill"
                        variants={staggerItem}
                        whileHover={canHover ? { y: -2, scale: 1.03 } : undefined}
                      >
                        <span className="skill-pill-dot" aria-hidden="true"></span>
                        {interest}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </section>

        {/* 3. Technical Skills Section */}
        <section id="skills" className="home-section" aria-label="Technical Skills">
          <Reveal>
            <div className="section-header">
              <span className="badge">Technical Stack</span>
              <h2 className="section-title">Technical Skills</h2>
              <p className="section-subtitle">
                Categorized languages, frameworks, and tools backed by hands-on academic and project work.
              </p>
            </div>
          </Reveal>

          <SkillsGrid categories={skillCategories} />
        </section>

        {/* 4. Featured Projects Section */}
        <section id="projects" className="home-section" aria-label="Featured Projects">
          <Reveal>
            <div className="section-header">
              <span className="badge">Selected Work</span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Practical builds across deep learning image classification, PHP & MySQL web systems, and predictive machine learning.
              </p>
            </div>
          </Reveal>

          <motion.div
            className="projects-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} headingTag="h3" />
            ))}
          </motion.div>

          <Reveal delay={120}>
            <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
              <MotionLink
                to="/projects"
                className="btn btn-secondary"
                whileHover={canHover ? buttonHover : undefined}
                whileTap={buttonTap}
              >
                Filter & Search All Projects →
              </MotionLink>
            </div>
          </Reveal>
        </section>

        {/* 5. Education Section (Timeline) */}
        <section id="education" className="home-section" aria-label="Education">
          <Reveal>
            <div className="section-header">
              <span className="badge">Academic Background</span>
              <h2 className="section-title">Education</h2>
              <p className="section-subtitle">
                Undergraduate engineering foundation in Information Technology.
              </p>
            </div>
          </Reveal>

          <EducationTimeline items={aboutMe.education} />
        </section>

        {/* 6. Contact Section */}
        <section id="contact" className="home-section home-contact-section" aria-label="Contact">
          <Reveal>
            <div className="section-header">
              <span className="badge">Contact</span>
              <h2 className="section-title">Let's Build Something Together.</h2>
              <p className="section-subtitle">
                Open to internships, software engineering projects, and machine learning collaborations. Reach out directly via email or the form below.
              </p>
            </div>
          </Reveal>

          <div className="contact-split-grid">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <h3 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.65rem)', fontWeight: 700, marginBottom: '0.85rem', color: 'var(--text-primary)' }}>
                Connect Directly
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.75, fontSize: '0.95rem' }}>
                Feel free to copy my email, open a direct draft, or connect on GitHub and LinkedIn.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.85rem' }}>
                <SpotlightCard style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.2rem', flexWrap: 'wrap' }}>
                  <div className="contact-icon-box" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="bento-stat-label">Email</div>
                    <a href={`mailto:${personalInfo.email}`} style={{ fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-all', fontSize: '0.93rem' }}>
                      {personalInfo.email}
                    </a>
                  </div>
                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn btn-secondary"
                    style={{ padding: '0.42rem 0.85rem', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}
                    whileHover={canHover ? { scale: 1.04 } : undefined}
                    whileTap={buttonTap}
                  >
                    {copiedEmail ? '✓ Copied' : 'Copy'}
                  </motion.button>
                </SpotlightCard>

                <SpotlightCard style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.2rem' }}>
                  <div className="contact-icon-box" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div>
                    <div className="bento-stat-label">Location</div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.93rem' }}>
                      {personalInfo.location} (Open to Remote & Internships)
                    </div>
                  </div>
                </SpotlightCard>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ fontSize: '0.88rem', padding: '0.62rem 1.2rem' }}
                  whileHover={canHover ? buttonHover : undefined}
                  whileTap={buttonTap}
                >
                  GitHub Profile ↗
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ fontSize: '0.88rem', padding: '0.62rem 1.2rem' }}
                  whileHover={canHover ? buttonHover : undefined}
                  whileTap={buttonTap}
                >
                  LinkedIn Profile ↗
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <ContactForm idPrefix="home-contact" />
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HeroTypewriter from '../components/HeroTypewriter';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import SpotlightCard from '../components/SpotlightCard';
import Toast from '../components/Toast';
import { useSEO } from '../hooks/useSEO';
import { personalInfo, aboutMe, projects, skillCategories, services } from '../data/portfolioData';

export default function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useSEO({
    title: `${personalInfo.name} | ${personalInfo.headline}`,
    description: `Personal portfolio of ${personalInfo.name} - ${personalInfo.role}. ${personalInfo.tagline}`,
    keywords: 'Tejas Patil, Software Developer, Machine Learning, Deep Learning, ResNet50, Python, React.js, Portfolio'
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

  return (
    <div className="page-container home-page animate-fade-in">
      <Toast visible={copiedEmail} message={`Copied ${personalInfo.email} to clipboard!`} />

      <div className="container">
        {/* Above-the-Fold Hero Section */}
        <section className="hero-section" aria-label="Hero Introduction">
          <SpotlightCard className="hero-surface">
            <div className="hero-grid">
              {/* Left Column: 3:4 Framed Portrait Card */}
              <div className="hero-visual-col">
                <div className="hero-portrait-card">
                  {!portraitFailed ? (
                    <img
                      src={personalInfo.avatarUrl || '/Tejas_Patil.jpeg'}
                      alt={personalInfo.name}
                      className="hero-portrait-img"
                      onError={() => setPortraitFailed(true)}
                      loading="eager"
                    />
                  ) : (
                    <div className="hero-portrait-fallback">TP</div>
                  )}

                  <div className="hero-portrait-overlay">
                    <div className="hero-portrait-status">
                      <span className="badge-pulse-dot" aria-hidden="true"></span>
                      <span>Available for Internships</span>
                    </div>
                    <div className="hero-portrait-caption">
                      <span className="hero-portrait-name">{personalInfo.name}</span>
                      <span className="hero-portrait-stack">Python • React • ML</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Introduction, Highlights & Actions */}
              <div className="hero-content-col">
                <div className="hero-meta-row">
                  <span className="badge">
                    <span className="badge-pulse-dot" aria-hidden="true"></span>
                    {personalInfo.statusBadge}
                  </span>
                  <span className="hero-location-pill">📍 {personalInfo.location}</span>
                </div>

                <h1 className="hero-title">
                  Hi, I'm <span className="section-title" style={{ display: 'inline', fontSize: 'inherit' }}>{personalInfo.name}</span>
                </h1>

                {/* Animated Typewriter Role */}
                <div className="hero-role" style={{ minHeight: '2rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>IT Engineering Student • </span>
                  <HeroTypewriter
                    words={[
                      "Aspiring Software Developer",
                      "Machine Learning Enthusiast",
                      "Python & React Builder",
                      "Continuous Problem Solver"
                    ]}
                    typingSpeed={70}
                    deletingSpeed={42}
                    pauseDuration={2200}
                  />
                </div>

                <p className="hero-tagline">
                  {personalInfo.tagline}
                </p>

                {/* Two Prominent Recruiter CTAs */}
                <div className="btn-group hero-btn-group">
                  <Link to="/projects" className="btn btn-primary">
                    View Projects →
                  </Link>
                  <Link to="/contact" className="btn btn-secondary">
                    Resume / Contact Me
                  </Link>
                </div>

                {/* Interactive Social & Frictionless Quick-Action Pills */}
                <div className="hero-social-row">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-social-pill"
                    aria-label="Visit Tejas Patil's GitHub Profile"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                    <span>GitHub ↗</span>
                  </a>

                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-social-pill"
                    aria-label="Visit Tejas Patil's LinkedIn Profile"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                    <span>LinkedIn ↗</span>
                  </a>

                  <a
                    href="/resume.pdf"
                    download="Tejas_Patil_Resume.pdf"
                    className="hero-social-pill"
                    aria-label="Download Tejas Patil Resume PDF"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    <span>Resume PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="hero-social-pill"
                    aria-label="Copy Tejas Patil's email address"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                    <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                  </button>
                </div>

                {/* Compact Core Highlights Strip */}
                <div className="hero-highlights-strip" aria-label="Key Highlights">
                  <div className="hero-highlight-item">
                    <span className="hero-highlight-value">{projects.length} Featured</span>
                    <span className="hero-highlight-label">ML & Full-Stack Projects</span>
                  </div>
                  <div className="hero-highlight-item">
                    <span className="hero-highlight-value">B.E. IT</span>
                    <span className="hero-highlight-label">Engineering Undergraduate</span>
                  </div>
                  <div className="hero-highlight-item">
                    <span className="hero-highlight-value">Core Stack</span>
                    <span className="hero-highlight-label">Python, React & ResNet50</span>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </section>

        {/* Bento-Grid About & Highlights Section */}
        <section className="home-bento-section" aria-label="About and Highlights">
          <Reveal>
            <div className="bento-about-grid">
              {/* Main Story Bento Tile */}
              <SpotlightCard className="bento-intro-tile">
                <div>
                  <span className="badge">About Me</span>
                  <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '1.15rem', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
                    Engineering practical software & exploring Applied AI
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.75 }}>
                    {aboutMe.intro[0]}
                  </p>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.75 }}>
                    {aboutMe.intro[1]}
                  </p>
                </div>
                <div className="btn-group">
                  <Link to="/about" className="btn btn-secondary" style={{ fontSize: '0.88rem', padding: '0.65rem 1.25rem' }}>
                    Full Story & Education →
                  </Link>
                  <Link to="/services" className="btn btn-secondary" style={{ fontSize: '0.88rem', padding: '0.65rem 1.25rem' }}>
                    Services Offered
                  </Link>
                </div>
              </SpotlightCard>

              {/* Profile Snapshot Bento Tile */}
              <SpotlightCard className="bento-profile-tile">
                <div>
                  <span className="badge">Snapshot</span>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                    Ready to Contribute & Learn
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {aboutMe.intro[2]}
                  </p>
                </div>

                <div className="bento-stat-grid">
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Degree</div>
                    <div className="bento-stat-value">B.E. Information Tech</div>
                  </div>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Focus Areas</div>
                    <div className="bento-stat-value">Software & ML</div>
                  </div>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Projects</div>
                    <div className="bento-stat-value">{projects.length} Case Studies</div>
                  </div>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Location</div>
                    <div className="bento-stat-value">{personalInfo.location}</div>
                  </div>
                </div>
              </SpotlightCard>

              {/* 3 Mindset Highlight Tiles */}
              {aboutMe.philosophy.map((item, idx) => (
                <SpotlightCard key={idx} className="bento-highlight-tile">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                    0{idx + 1} / PRINCIPLE
                  </span>
                  <h3 style={{ fontSize: '1.08rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.65 }}>
                    {item.desc}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Featured Impact-First Projects Section */}
        <section style={{ margin: '5.5rem 0' }} aria-label="Featured Projects">
          <Reveal>
            <div className="section-header">
              <span className="badge">Featured Work</span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Academic explorations and software projects structured around the problem solved, architecture used, and outcomes observed.
              </p>
            </div>
          </Reveal>

          <div className="projects-grid">
            {projects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 90} style={{ display: 'flex' }}>
                <ProjectCard project={project} headingTag="h3" />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Scannable Skills Bento Grid */}
        <section style={{ margin: '5.5rem 0' }} aria-label="Skills Snapshot">
          <Reveal>
            <div className="section-header">
              <span className="badge">Technical Stack</span>
              <h2 className="section-title">Skills & Tooling</h2>
              <p className="section-subtitle">
                Organized by engineering discipline—clean, scannable capabilities built through coursework and hands-on projects.
              </p>
            </div>
          </Reveal>

          <div className="bento-skills-grid">
            {skillCategories.map((cat, idx) => {
              const spanClass =
                idx === 0 || idx === 3
                  ? 'bento-skill-card bento-skill-card-wide'
                  : 'bento-skill-card bento-skill-card-compact';

              return (
                <Reveal key={cat.category} delay={idx * 75} className={spanClass} style={{ display: 'flex' }}>
                  <SpotlightCard style={{ padding: '2rem', display: 'flex', flexDirection: 'column', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {cat.category}
                      </h3>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {cat.skills.length} skills
                      </span>
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.55 }}>
                      {cat.description}
                    </p>
                    <div className="skill-pills-wrap">
                      {cat.skills.map((skill) => (
                        <span key={skill} className="skill-pill">
                          <span className="skill-pill-dot" aria-hidden="true"></span>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Developing Services Showcase */}
        <section style={{ margin: '5.5rem 0' }} aria-label="Services Offered">
          <Reveal>
            <div className="section-header">
              <span className="badge">Developing Capabilities</span>
              <h2 className="section-title">Services Offered</h2>
              <p className="section-subtitle">
                Honest, beginner-friendly technical work I can deliver reliably while continuing to grow.
              </p>
            </div>
          </Reveal>

          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 70} style={{ display: 'flex' }}>
                <SpotlightCard style={{ padding: '2rem', display: 'flex', flexDirection: 'column', width: '100%' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '38px',
                      height: '38px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--accent-subtle)',
                      border: '1px solid var(--border-accent)',
                      color: 'var(--accent-primary)',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      marginBottom: '1rem'
                    }}
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </div>

                  <h3 style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: '0.7rem', color: 'var(--text-primary)' }}>
                    {service.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '1.25rem', flex: 1 }}>
                    {service.description}
                  </p>
                  <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                    <strong style={{ color: 'var(--text-secondary)' }}>Best for: </strong>
                    {service.suitableFor}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {service.skills.map((s) => (
                      <span key={s} className="tech-chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/services" className="btn btn-secondary">
              View All Services & Process →
            </Link>
          </div>
        </section>

        {/* Frictionless Call to Action Banner */}
        <Reveal>
          <SpotlightCard
            as="section"
            style={{
              margin: '5rem 0 1.5rem',
              padding: 'clamp(2.25rem, 4vw, 3.5rem) 2rem',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--accent-gradient-subtle)',
              textAlign: 'center'
            }}
            aria-label="Collaboration Invitation"
          >
            <span className="badge">Get Connected</span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)', fontWeight: 700, marginBottom: '0.85rem' }}>
              Looking for an enthusiastic intern or junior developer?
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '620px', margin: '0 auto 2rem', fontSize: '1.025rem', lineHeight: 1.7 }}>
              I am eager to learn, solve practical problems, and contribute reliably to software engineering and machine learning teams.
            </p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
              <Link to="/contact" className="btn btn-primary">
                Send a Message →
              </Link>
              <button type="button" onClick={handleCopyEmail} className="btn btn-secondary">
                {copiedEmail ? '✓ Email Copied!' : `Copy ${personalInfo.email}`}
              </button>
              <a href={`mailto:${personalInfo.email}`} className="btn btn-secondary">
                Open Mail App ↗
              </a>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}

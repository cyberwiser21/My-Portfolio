import React from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import Reveal from '../components/Reveal';
import SpotlightCard from '../components/SpotlightCard';
import { useSEO } from '../hooks/useSEO';
import { personalInfo, aboutMe, skillCategories } from '../data/portfolioData';

export default function About() {
  useSEO({
    title: `About Me | ${personalInfo.name}`,
    description: `Learn more about ${personalInfo.name}, an Information Technology engineering student in India with a passion for software development, AI, ML, and continuous technical growth.`,
    keywords: 'About Tejas Patil, Education, Technical Skills, Engineering Student, Software Developer'
  });

  return (
    <div className="page-container about-page animate-fade-in">
      <div className="container">
        <div className="section-header">
          <span className="badge">Get to know me</span>
          <h1 className="section-title">About Me</h1>
          <p className="section-subtitle">
            Information Technology engineering student focused on software engineering, deep learning, and practical problem-solving.
          </p>
        </div>

        {/* Bento Grid: Bio, Profile Snapshot & Principles */}
        <Reveal>
          <div className="bento-about-grid" style={{ marginBottom: '5rem' }}>
            {/* Profile Card Bento Tile */}
            <SpotlightCard
              className="bento-profile-tile"
              style={{
                alignItems: 'center',
                textAlign: 'center'
              }}
            >
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar
                  src={personalInfo.avatarUrl || '/Tejas_Patil.jpeg'}
                  alt={personalInfo.name}
                  size={148}
                  style={{ marginBottom: '1.35rem' }}
                />

                <h2 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '0.25rem' }}>{personalInfo.name}</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.75rem' }}>
                  IT Engineering Student
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <span>📍 {personalInfo.location}</span>
                  <span>•</span>
                  <span style={{ color: 'var(--status-green)', fontWeight: 600 }}>● Open for Roles</span>
                </div>

                <div className="bento-stat-grid" style={{ width: '100%', textAlign: 'left', marginTop: 0 }}>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Degree</div>
                    <div className="bento-stat-value">B.E. Information Tech</div>
                  </div>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Focus</div>
                    <div className="bento-stat-value">Software & ML</div>
                  </div>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Status</div>
                    <div className="bento-stat-value">Undergraduate</div>
                  </div>
                  <div className="bento-stat-item">
                    <div className="bento-stat-label">Availability</div>
                    <div className="bento-stat-value">Internships</div>
                  </div>
                </div>
              </div>

              <a
                href="/resume.pdf"
                download="Tejas_Patil_Resume.pdf"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '1.5rem', padding: '0.7rem 1rem', fontSize: '0.875rem' }}
                title="Download Tejas Patil's Resume PDF"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download Resume (PDF)
              </a>
            </SpotlightCard>

            {/* Story & Introduction Bento Tile */}
            <SpotlightCard className="bento-intro-tile">
              <div>
                <span className="badge">Background & Mindset</span>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.15rem)', fontWeight: 700, marginBottom: '1.25rem', lineHeight: 1.25, letterSpacing: '-0.025em' }}>
                  Driven by curiosity, coding practical solutions, and continuous growth.
                </h2>

                {aboutMe.intro.map((paragraph, idx) => (
                  <p
                    key={idx}
                    style={{
                      color: 'var(--text-secondary)',
                      marginBottom: '1.1rem',
                      lineHeight: 1.8,
                      fontSize: '0.975rem'
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="btn-group" style={{ marginTop: '1.75rem' }}>
                <Link to="/contact" className="btn btn-primary">
                  Contact Me →
                </Link>
                <Link to="/projects" className="btn btn-secondary">
                  Explore Projects
                </Link>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub Profile ↗
                </a>
              </div>
            </SpotlightCard>

            {/* 3 Principle Bento Highlights */}
            {aboutMe.philosophy.map((item, idx) => (
              <SpotlightCard key={idx} className="bento-highlight-tile">
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                  0{idx + 1} / CORE VALUE
                </span>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                  {item.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>

        {/* Technical Skills Bento Grid */}
        <section style={{ margin: '5rem 0' }}>
          <Reveal>
            <div className="section-header">
              <span className="badge">Knowledge Base</span>
              <h2 className="section-title">Technical Skills</h2>
              <p className="section-subtitle">
                A scannable breakdown of programming languages, frameworks, and tools used in my academic and self-driven work.
              </p>
            </div>
          </Reveal>

          <div className="bento-skills-grid">
            {skillCategories.map((group, index) => {
              const spanClass =
                index === 0 || index === 3
                  ? 'bento-skill-card bento-skill-card-wide'
                  : 'bento-skill-card bento-skill-card-compact';

              return (
                <Reveal key={group.category} delay={index * 75} className={spanClass} style={{ display: 'flex' }}>
                  <SpotlightCard style={{ padding: '2rem', display: 'flex', flexDirection: 'column', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--accent-subtle)',
                          border: '1px solid var(--border-accent)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--accent-primary)',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          fontSize: '0.85rem'
                        }}
                      >
                        0{index + 1}
                      </div>
                      <h3 style={{ fontSize: '1.22rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                        {group.category}
                      </h3>
                    </div>

                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                      {group.description}
                    </p>

                    <div className="skill-pills-wrap">
                      {group.skills.map((skill) => (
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

        {/* Education Timeline Bento */}
        <section style={{ margin: '5rem 0 2.5rem' }}>
          <Reveal>
            <div className="section-header">
              <span className="badge">Academic Journey</span>
              <h2 className="section-title">Education & Milestones</h2>
              <p className="section-subtitle">
                Formal academic foundation combined with continuous self-initiated project explorations.
              </p>
            </div>
          </Reveal>

          <div className="bento-skills-grid">
            <Reveal delay={60} className="bento-skill-card" style={{ display: 'flex' }}>
              <SpotlightCard style={{ padding: '2.25rem', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Bachelor of Engineering (B.E.) in Information Technology
                  </h3>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600, background: 'var(--accent-subtle)', border: '1px solid var(--border-accent)', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)' }}>
                    Undergraduate • In Progress
                  </span>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.85rem', fontWeight: 500 }}>
                  Engineering College • {personalInfo.location}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
                  Undertaking comprehensive coursework in computer systems, object-oriented programming, relational databases (SQL), data structures and algorithms, and applied machine learning.
                </p>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={140} className="bento-skill-card" style={{ display: 'flex' }}>
              <SpotlightCard style={{ padding: '2.25rem', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Self-Driven Project Development & Learning
                  </h3>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600, background: 'var(--accent-subtle)', border: '1px solid var(--border-accent)', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)' }}>
                    Continuous
                  </span>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.85rem', fontWeight: 500 }}>
                  Independent Explorations & GitHub
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
                  Designing and completing hands-on projects including deep learning biomedical signal classification with ResNet50, predictive blood glucose regression modeling with Scikit-learn, and a role-based College Complaint Management System with PHP and MySQL.
                </p>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import SpotlightCard from '../components/SpotlightCard';
import Toast from '../components/Toast';
import { useSEO } from '../hooks/useSEO';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  useSEO({
    title: `Contact | ${personalInfo.name}`,
    description: `Connect with ${personalInfo.name} for internship opportunities, software development, or machine learning collaborations.`,
    keywords: 'Contact Tejas Patil, Software Developer, Internships, Collaboration'
  });

  const [copied, setCopied] = useState(false);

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
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <div className="page-container contact-page animate-fade-in">
      <Toast visible={copied} message={`Copied ${personalInfo.email} to clipboard!`} />

      <div className="container">
        <div className="section-header">
          <span className="badge">Get in Touch</span>
          <h1 className="section-title">Let's Build Something Together.</h1>
          <p className="section-subtitle">
            Whether you have an internship opportunity, a collaborative project, or just want to connect, feel free to reach out.
          </p>
        </div>

        <Reveal>
          <div className="contact-split-grid">
            <div>
              <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 1.85rem)', fontWeight: 700, marginBottom: '0.9rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                Direct Channels
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.85rem', lineHeight: 1.75, fontSize: '0.975rem' }}>
                Based in {personalInfo.location} and open to internships, junior software roles, and machine learning projects.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginBottom: '2rem' }}>
                <SpotlightCard
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.1rem',
                    padding: '1.25rem',
                    flexWrap: 'wrap'
                  }}
                >
                  <div className="contact-icon-box" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="bento-stat-label">Email Address</div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      style={{ fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-all', fontSize: '0.95rem' }}
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn btn-secondary"
                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem', flexShrink: 0, fontFamily: 'var(--font-mono)' }}
                    title="Copy email address to clipboard"
                  >
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                </SpotlightCard>

                <SpotlightCard
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.1rem',
                    padding: '1.25rem'
                  }}
                >
                  <div className="contact-icon-box" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div>
                    <div className="bento-stat-label">Location</div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      {personalInfo.location} (Remote & Relocation Open)
                    </div>
                  </div>
                </SpotlightCard>
              </div>

              <h3 style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                Social Profiles
              </h3>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ fontSize: '0.9rem', padding: '0.65rem 1.25rem' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                  GitHub Profile ↗
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ fontSize: '0.9rem', padding: '0.65rem 1.25rem' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                  LinkedIn Profile ↗
                </a>
              </div>
            </div>

            <ContactForm idPrefix="contact-page" />
          </div>
        </Reveal>
      </div>
    </div>
  );
}

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SpotlightCard from '../components/SpotlightCard';
import { useSEO } from '../hooks/useSEO';
import { projects, personalInfo } from '../data/portfolioData';

export default function ProjectDetail() {
  const { id } = useParams();
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];

  useSEO({
    title: project ? `${project.title} | Case Study - ${personalInfo.name}` : `Project Not Found | ${personalInfo.name}`,
    description: project ? project.shortDescription : 'Project case study overview.',
    keywords: project ? project.technologies.join(', ') : ''
  });

  if (!project) {
    return (
      <div className="page-container" style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="container">
          <span className="badge" style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
            Project Not Found
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, margin: '1rem 0' }}>
            Looking for something else?
          </h1>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            We couldn't find a case study with the identifier "{id}".
          </p>
          <Link to="/projects" className="btn btn-primary">
            ← Back to All Projects
          </Link>
        </div>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <div className="page-container project-detail-page animate-fade-in">
      <div className="container">
        {/* Back Link */}
        <div style={{ marginBottom: '2rem' }}>
          <Link
            to="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
              fontWeight: 600,
              transition: 'color var(--transition-fast)'
            }}
          >
            ← Back to All Projects
          </Link>
        </div>

        {/* Project Header Banner */}
        <Reveal>
          <SpotlightCard
            style={{
              padding: 'clamp(1.75rem, 4vw, 3.25rem)',
              marginBottom: '3rem',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
              <span className="badge" style={{ margin: 0 }}>
                {project.badge}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Category: <strong style={{ color: 'var(--text-primary)' }}>{project.category}</strong>
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(1.9rem, 4.2vw, 3.1rem)', fontWeight: 700, lineHeight: 1.18, marginBottom: '1.15rem', letterSpacing: '-0.025em' }}>
              {project.title}
            </h1>

            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '850px', marginBottom: '2.25rem' }}>
              {project.detailedDescription || project.shortDescription}
            </p>

            {/* Metadata Grid: Role, Timeline, Links */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                gap: '1.5rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid var(--border-color)'
              }}
            >
              <div>
                <div className="bento-stat-label">My Role</div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                  {project.role}
                </div>
              </div>

              <div>
                <div className="bento-stat-label">Scope & Timeline</div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                  {project.timeline}
                </div>
              </div>

              <div>
                <div className="bento-stat-label">Repository & Links</div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--accent-text)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.95rem' }}
                    >
                      GitHub Codebase ↗
                    </a>
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                      Academic Project (Code on Request)
                    </span>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--accent-text)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.95rem' }}
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Tools & Technologies */}
        <Reveal>
          <section style={{ marginBottom: '3.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Tools, Frameworks & Libraries
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {project.tools.map((tool) => (
                <span key={tool} className="tech-chip" style={{ fontSize: '0.85rem', padding: '0.4rem 0.95rem' }}>
                  {tool}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Case Study Deep-Dive: Problem & Results */}
        <Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem', marginBottom: '3.5rem' }}>
            <SpotlightCard style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div className="skill-category-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <circle cx="12" cy="12" r="4"></circle>
                  </svg>
                </div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 700, margin: 0 }}>The Problem & Context</h2>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.975rem', margin: 0 }}>
                {project.problem}
              </p>
            </SpotlightCard>

            <SpotlightCard style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div className="skill-category-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                </div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 700, margin: 0 }}>Results & Takeaways</h2>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.975rem', margin: 0 }}>
                {project.results}
              </p>
            </SpotlightCard>
          </div>
        </Reveal>

        {/* Process & Methodology */}
        <Reveal>
          <SpotlightCard as="section" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)', marginBottom: '4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.85rem' }}>
              <div className="skill-category-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 700, margin: 0 }}>Implementation Process</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.5rem' }}>
              {project.process.map((step, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)'
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                    Step 0{idx + 1}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.6rem' }}>
                    {step.step}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Next / Previous Project Navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.25rem',
            paddingTop: '2.25rem',
            borderTop: '1px solid var(--border-color)'
          }}
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              className="btn btn-secondary"
              style={{ fontSize: '0.875rem' }}
            >
              ← Previous: {prevProject.title}
            </Link>
          ) : (
            <Link to="/projects" className="btn btn-secondary" style={{ fontSize: '0.875rem' }}>
              ← View All Projects
            </Link>
          )}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.id}`}
              className="btn btn-primary"
              style={{ fontSize: '0.875rem', marginLeft: 'auto' }}
            >
              Next: {nextProject.title} →
            </Link>
          ) : (
            <Link to="/contact" className="btn btn-primary" style={{ fontSize: '0.875rem', marginLeft: 'auto' }}>
              Get in Touch →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

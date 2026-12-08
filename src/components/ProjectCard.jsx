import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import SpotlightCard from './SpotlightCard';
import {
  staggerItem,
  hoverLift,
  buttonHover,
  buttonTap,
  useCanHover
} from '../animations/motionVariants';

const MotionLink = motion.create(Link);

function ProjectVisualGraphic({ type }) {
  if (type === 'ecg') {
    return (
      <svg className="project-visual-svg" viewBox="0 0 320 96" fill="none" aria-hidden="true">
        <path
          d="M0 54 H58 L70 54 L78 40 L86 64 L96 18 L106 80 L114 48 L124 54 H185 L196 54 L204 42 L212 62 L222 22 L232 76 L240 50 L250 54 H320"
          stroke="url(#ecgGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="ecgGrad" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(59,130,246,0.25)" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (type === 'regression') {
    return (
      <svg className="project-visual-svg" viewBox="0 0 320 96" fill="none" aria-hidden="true">
        <path
          d="M16 74 C68 68, 92 32, 146 38 C196 44, 232 22, 304 20"
          stroke="url(#regGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="58" cy="64" r="3.5" fill="#60a5fa" opacity="0.7" />
        <circle cx="104" cy="40" r="4" fill="#3b82f6" />
        <circle cx="156" cy="46" r="3.5" fill="#818cf8" opacity="0.8" />
        <circle cx="218" cy="28" r="4" fill="#6366f1" />
        <circle cx="276" cy="24" r="3.5" fill="#60a5fa" />
        <defs>
          <linearGradient id="regGrad" x1="16" y1="74" x2="304" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg className="project-visual-svg" viewBox="0 0 320 96" fill="none" aria-hidden="true">
      <rect x="34" y="18" width="74" height="60" rx="8" stroke="rgba(59,130,246,0.35)" fill="rgba(59,130,246,0.08)" />
      <rect x="44" y="30" width="54" height="8" rx="4" fill="#3b82f6" opacity="0.65" />
      <rect x="44" y="45" width="40" height="6" rx="3" fill="#94a3b8" opacity="0.45" />
      <rect x="44" y="57" width="46" height="6" rx="3" fill="#94a3b8" opacity="0.35" />

      <path d="M112 48 H134" stroke="#60a5fa" strokeWidth="2" strokeDasharray="3 3" />

      <ellipse cx="160" cy="30" rx="22" ry="8" stroke="url(#dbGrad)" strokeWidth="2" fill="rgba(59,130,246,0.12)" />
      <path d="M138 30 V66 C138 70.4 147.8 74 160 74 C172.2 74 182 70.4 182 66 V30" stroke="url(#dbGrad)" strokeWidth="2" />
      <path d="M138 48 C138 52.4 147.8 56 160 56 C172.2 56 182 52.4 182 48" stroke="rgba(99,102,241,0.55)" strokeWidth="1.8" />

      <path d="M186 48 H208" stroke="#60a5fa" strokeWidth="2" strokeDasharray="3 3" />

      <rect x="212" y="18" width="74" height="60" rx="8" stroke="rgba(16,185,129,0.38)" fill="rgba(16,185,129,0.07)" />
      <circle cx="228" cy="35" r="4" fill="#f59e0b" />
      <rect x="237" y="32" width="38" height="6" rx="3" fill="#94a3b8" opacity="0.5" />
      <circle cx="228" cy="49" r="4" fill="#3b82f6" />
      <rect x="237" y="46" width="34" height="6" rx="3" fill="#94a3b8" opacity="0.5" />
      <circle cx="228" cy="63" r="4" fill="#10b981" />
      <rect x="237" y="60" width="40" height="6" rx="3" fill="#10b981" opacity="0.7" />

      <defs>
        <linearGradient id="dbGrad" x1="138" y1="22" x2="182" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function ProjectCard({
  project,
  onTechClick = null,
  selectedTech = null,
  headingTag: HeadingTag = 'h3',
  showFullHighlights = false
}) {
  const canHover = useCanHover();

  return (
    <motion.div
      variants={staggerItem}
      whileHover={canHover ? hoverLift : undefined}
      style={{ display: 'flex', width: '100%' }}
    >
      <SpotlightCard as="article" className="project-card" style={{ width: '100%' }}>
        {/* Project Visual Header */}
        <div className="project-visual-banner">
          <div className="project-visual-grid-bg" aria-hidden="true" />
          <div className="project-visual-motion">
            <ProjectVisualGraphic type={project.visualType} />
          </div>
          <Link
            to={`/projects/${project.id}`}
            className="project-quick-view"
            aria-label={`Read more about ${project.title}`}
          >
            <span>Read Case Study</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Card Header */}
        <div className="project-card-header">
          <div className="project-meta-row">
            <span className="domain-pill">{project.category}</span>
            <span className="project-badge-text">{project.badge}</span>
          </div>

          <HeadingTag className="project-card-title">
            <Link to={`/projects/${project.id}`}>{project.title}</Link>
          </HeadingTag>
        </div>

        {/* Body: Description + Highlights + Tech Stack */}
        <div className="project-card-body">
          <p className="project-card-desc">
            {project.shortDescription}
          </p>

          {showFullHighlights && project.highlights?.length > 0 && (
            <ul className="project-highlights-list">
              {project.highlights.map((h, idx) => (
                <li key={idx}>
                  <span className="highlight-chevron" aria-hidden="true">›</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Technologies Used */}
          <div className="project-tech-row">
            {project.technologies.map((tech) => (
              <motion.button
                key={tech}
                type="button"
                onClick={onTechClick ? () => onTechClick(tech) : undefined}
                className={`tech-chip ${selectedTech === tech ? 'active' : ''} ${onTechClick ? 'is-interactive' : ''}`}
                disabled={!onTechClick}
                title={onTechClick ? `Filter by ${tech}` : tech}
                whileHover={canHover ? { y: -1, scale: 1.04 } : undefined}
                whileTap={onTechClick ? buttonTap : undefined}
              >
                {tech}
              </motion.button>
            ))}
          </div>

          {/* Action Footer */}
          <div className="project-card-footer">
            <div className="project-card-links-left">
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-github"
                  aria-label={`View Live Demo for ${project.title}`}
                  whileHover={canHover ? buttonHover : undefined}
                  whileTap={buttonTap}
                >
                  <span>Live Demo</span>
                  <span className="github-arrow" aria-hidden="true">↗</span>
                </motion.a>
              )}
              {project.githubUrl ? (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-github"
                  aria-label={`View GitHub repository for ${project.title}`}
                  whileHover={canHover ? buttonHover : undefined}
                  whileTap={buttonTap}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                  <span>GitHub</span>
                  <span className="github-arrow" aria-hidden="true">↗</span>
                </motion.a>
              ) : (
                <span className="archive-badge">
                  <span className="archive-dot" aria-hidden="true"></span>
                  Academic Build
                </span>
              )}
            </div>

            <MotionLink
              to={`/projects/${project.id}`}
              className="btn-case-study"
              aria-label={`Read more about ${project.title}`}
              whileHover={canHover ? buttonHover : undefined}
              whileTap={buttonTap}
            >
              <span>Read More</span>
              <span className="case-study-arrow" aria-hidden="true">→</span>
            </MotionLink>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

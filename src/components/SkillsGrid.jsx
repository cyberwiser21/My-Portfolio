import React from 'react';
import { motion } from 'motion/react';
import SpotlightCard from './SpotlightCard';
import {
  VIEWPORT_ONCE,
  staggerContainer,
  staggerItem,
  hoverLift,
  useCanHover
} from '../animations/motionVariants';

function SkillCategoryIcon({ type }) {
  if (type === 'code') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    );
  }
  if (type === 'web') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    );
  }
  if (type === 'database') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    );
  }
  if (type === 'ai') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2"></rect>
        <rect x="9" y="9" width="6" height="6"></rect>
        <line x1="9" y1="1" x2="9" y2="4"></line>
        <line x1="15" y1="1" x2="15" y2="4"></line>
        <line x1="9" y1="20" x2="9" y2="23"></line>
        <line x1="15" y1="20" x2="15" y2="23"></line>
        <line x1="20" y1="9" x2="23" y2="9"></line>
        <line x1="20" y1="14" x2="23" y2="14"></line>
        <line x1="1" y1="9" x2="4" y2="9"></line>
        <line x1="1" y1="14" x2="4" y2="14"></line>
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
    </svg>
  );
}

export function SkillLogo({ name }) {
  switch (name) {
    case 'Python':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11.9 2C8.4 2 8.7 3.5 8.7 3.5V5.1H12V5.6H6.9C6.9 5.6 4.5 5.3 4.5 9.1C4.5 12.9 6.6 12.8 6.6 12.8H8V10.8C8 10.8 7.9 8.7 10 8.7H13.6C13.6 8.7 15.6 8.7 15.6 6.7V3.9C15.6 3.9 15.9 2 11.9 2ZM10 3.2C10.4 3.2 10.7 3.5 10.7 3.9C10.7 4.3 10.4 4.6 10 4.6C9.6 4.6 9.3 4.3 9.3 3.9C9.3 3.5 9.6 3.2 10 3.2Z" fill="#3776AB" />
          <path d="M12.1 22C15.6 22 15.3 20.5 15.3 20.5V18.9H12V18.4H17.1C17.1 18.4 19.5 18.7 19.5 14.9C19.5 11.1 17.4 11.2 17.4 11.2H16V13.2C16 13.2 16.1 15.3 14 15.3H10.4C10.4 15.3 8.4 15.3 8.4 17.3V20.1C8.4 20.1 8.1 22 12.1 22ZM14 20.8C13.6 20.8 13.3 20.5 13.3 20.1C13.3 19.7 13.6 19.4 14 19.4C14.4 19.4 14.7 19.7 14.7 20.1C14.7 20.5 14.4 20.8 14 20.8Z" fill="#FFD43B" />
        </svg>
      );

    case 'C':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z" fill="#2563EB" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M15.4 9.5A4.2 4.2 0 1 0 15.4 14.5" stroke="#93C5FD" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'C++':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z" fill="#00599C" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M12.2 9.8A3.2 3.2 0 1 0 12.2 14.2" stroke="#E0F2FE" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M14.5 12H16.9M15.7 10.8V13.2M17.7 12H19.7M18.7 11V13" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'PHP':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" fillOpacity="0.26" stroke="#818CF8" strokeWidth="1.5" />
          <text x="12" y="14.4" textAnchor="middle" fill="#C7D2FE" fontSize="6.8" fontWeight="700" fontFamily="monospace">php</text>
        </svg>
      );

    case 'JavaScript':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#F7DF1E" />
          <text x="14.5" y="17.5" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontWeight="800" fontFamily="sans-serif">JS</text>
        </svg>
      );

    case 'HTML':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3H20L18.5 19.2L12 21L5.5 19.2L4 3Z" fill="#E34F26" fillOpacity="0.24" stroke="#F97316" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 7.5H8.5L8.9 11.5H15.3L14.8 15.6L12 16.5L9.2 15.6L9 13.8" stroke="#FDBA74" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'CSS':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3H20L18.5 19.2L12 21L5.5 19.2L4 3Z" fill="#1572B6" fillOpacity="0.26" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 7.8H15.7L11.5 11.4H15.2L14.7 15.5L12 16.4L9.3 15.5L9.1 13.9" stroke="#BAE6FD" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'React':
    case 'React.js':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );

    case 'MySQL':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#00758F" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M4.5 6V18C4.5 19.5 7.9 20.8 12 20.8C16.1 20.8 19.5 19.5 19.5 18V6" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M4.5 12C4.5 13.5 7.9 14.8 12 14.8C16.1 14.8 19.5 13.5 19.5 12" stroke="#F59E0B" strokeWidth="1.4" />
        </svg>
      );

    case 'TensorFlow':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L4 7.1V11.1L9.5 7.9V21.5L12 20V2.5Z" fill="#FF6F00" />
          <path d="M12 2.5L20 7.1V11.1L14.5 7.9V11.2L17.5 13V16.4L14.5 14.7V20L12 21.5V2.5Z" fill="#FFA000" />
        </svg>
      );

    case 'Scikit-learn':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="8" cy="14" r="4.5" fill="#3499CD" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="15.5" cy="10" r="5" fill="#F7931E" fillOpacity="0.3" stroke="#FB923C" strokeWidth="1.5" />
          <circle cx="15.5" cy="10" r="1.4" fill="#FDBA74" />
        </svg>
      );

    case 'ResNet50':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="9.5" width="4.5" height="5" rx="1" stroke="#60A5FA" strokeWidth="1.5" />
          <rect x="9.8" y="9.5" width="4.5" height="5" rx="1" stroke="#818CF8" strokeWidth="1.5" />
          <rect x="16.5" y="9.5" width="4.5" height="5" rx="1" stroke="#34D399" strokeWidth="1.5" />
          <path d="M5.2 9.5C5.2 5 18.8 5 18.8 9.5" stroke="#A78BFA" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'Machine Learning':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="5" cy="7" r="2" fill="#60A5FA" />
          <circle cx="5" cy="17" r="2" fill="#60A5FA" />
          <circle cx="12" cy="12" r="2.2" fill="#818CF8" />
          <circle cx="19" cy="7" r="2" fill="#38BDF8" />
          <circle cx="19" cy="17" r="2" fill="#38BDF8" />
          <path d="M6.8 8L10.2 10.8M6.8 16L10.2 13.2M13.8 10.8L17.2 8M13.8 13.2L17.2 16" stroke="#94A3B8" strokeWidth="1.3" />
        </svg>
      );

    case 'Deep Learning':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="4.5" cy="6" r="1.6" fill="#60A5FA" />
          <circle cx="4.5" cy="12" r="1.6" fill="#60A5FA" />
          <circle cx="4.5" cy="18" r="1.6" fill="#60A5FA" />
          <circle cx="12" cy="8.5" r="1.7" fill="#A78BFA" />
          <circle cx="12" cy="15.5" r="1.7" fill="#A78BFA" />
          <circle cx="19.5" cy="12" r="1.9" fill="#34D399" />
          <path d="M6 6.5L10.5 8.5M6 12L10.5 8.5M6 12L10.5 15.5M6 17.5L10.5 15.5M13.6 8.8L17.8 11.4M13.6 15.2L17.8 12.6" stroke="#94A3B8" strokeWidth="1.15" />
        </svg>
      );

    case 'Git':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" fillOpacity="0.24" stroke="#F05032" strokeWidth="1.5" />
          <circle cx="12" cy="8.5" r="1.5" fill="#FDBA74" />
          <circle cx="12" cy="15.5" r="1.5" fill="#FDBA74" />
          <circle cx="15.2" cy="12" r="1.5" fill="#FDBA74" />
          <path d="M12 10V14M12 10.5L14.2 11.5" stroke="#FDBA74" strokeWidth="1.3" />
        </svg>
      );

    case 'GitHub':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
        </svg>
      );

    case 'VS Code':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M16.8 3L9.4 10.1L5.2 6.9L3.5 7.8L7.6 12L3.5 16.2L5.2 17.1L9.4 13.9L16.8 21L20.5 19.2V4.8L16.8 3ZM16.8 8.1V15.9L12.1 12L16.8 8.1Z" fill="#38BDF8" />
        </svg>
      );

    case 'Jupyter Notebook':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.5" ry="3.8" transform="rotate(-15 12 12)" stroke="#F37626" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.8" transform="rotate(15 12 12)" stroke="#FB923C" strokeWidth="1.2" opacity="0.7" />
          <circle cx="17.5" cy="5.5" r="1.5" fill="#94A3B8" />
          <circle cx="6.5" cy="18.5" r="1.5" fill="#94A3B8" />
          <circle cx="6.2" cy="6.5" r="1.1" fill="#CBD5E1" />
        </svg>
      );

    case 'Streamlit':
      return (
        <svg className="skill-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 16.5L7.5 6.5L12 12.5L16.5 6.5L21 16.5H3Z" fill="#FF4B4B" fillOpacity="0.28" stroke="#FF4B4B" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="5.5" r="1.3" fill="#FF4B4B" />
        </svg>
      );

    default:
      return <span className="skill-pill-dot" aria-hidden="true" />;
  }
}

export default function SkillsGrid({ categories = [] }) {
  const canHover = useCanHover();

  return (
    <motion.div
      className="skills-cards-grid"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      {categories.map((cat) => (
        <motion.div
          key={cat.category}
          variants={staggerItem}
          whileHover={canHover ? hoverLift : undefined}
          style={{ display: 'flex' }}
        >
          <SpotlightCard className="skill-category-card">
            <div className="skill-category-header">
              <div className="skill-category-icon">
                <SkillCategoryIcon type={cat.icon} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                  {cat.category}
                </h3>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {cat.skills.length} {cat.skills.length === 1 ? 'technology' : 'technologies'}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.58, marginBottom: '1.25rem' }}>
              {cat.description}
            </p>

            <div className="skill-pills-wrap" style={{ marginTop: 'auto' }}>
              {cat.skills.map((skill) => (
                <motion.span
                  key={skill}
                  className="skill-pill"
                  whileHover={canHover ? { y: -2, scale: 1.04 } : undefined}
                  whileTap={{ scale: 0.97 }}
                >
                  <SkillLogo name={skill} />
                  <span>{skill}</span>
                </motion.span>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      ))}
    </motion.div>
  );
}

import React from 'react';
import Reveal from './Reveal';
import SpotlightCard from './SpotlightCard';

/**
 * Clean, responsive Education timeline rendered from portfolioData.aboutMe.education
 */
export default function EducationTimeline({ items = [] }) {
  const isSingle = items.length <= 1;

  return (
    <div className={`education-timeline ${isSingle ? 'is-single' : ''}`}>
      {items.map((edu, idx) => (
        <Reveal key={edu.id || idx} delay={idx * 80}>
          <div className="timeline-item">
            {!isSingle && (
              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-dot" />
              </div>
            )}

            <SpotlightCard className="timeline-card">
              <div className="timeline-card-top">
                <div className="timeline-main">
                  <div className="timeline-degree-row">
                    <span className="timeline-icon-badge" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                        <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                      </svg>
                    </span>
                    <div>
                      <h3 className="timeline-degree">{edu.degree}</h3>
                      <div className="timeline-institution">
                        {edu.institution}
                        {edu.location ? ` • ${edu.location}` : ''}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="timeline-meta">
                  <span className="timeline-duration-pill">{edu.duration?.trim()}</span>
                  {edu.status && (
                    <span className="timeline-status">{edu.status}</span>
                  )}
                </div>
              </div>

              {edu.highlights && (
                <div className="timeline-highlights">
                  <p>{edu.highlights}</p>
                </div>
              )}
            </SpotlightCard>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

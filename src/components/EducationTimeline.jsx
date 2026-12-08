import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import SpotlightCard from './SpotlightCard';
import { EASE_OUT, hoverLift, useCanHover } from '../animations/motionVariants';

/**
 * Scroll-triggered Education timeline rendered from portfolioData.aboutMe.education
 */
export default function EducationTimeline({ items = [] }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const canHover = useCanHover();
  const isSingle = items.length <= 1;

  return (
    <div ref={containerRef} className={`education-timeline ${isSingle ? 'is-single' : ''}`}>
      {items.map((edu, idx) => (
        <motion.div
          key={edu.id || idx}
          className="timeline-item"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.55, delay: idx * 0.12, ease: EASE_OUT }}
        >
          {!isSingle && (
            <div className="timeline-marker" aria-hidden="true">
              <motion.span
                className="timeline-line"
                initial={{ scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.12 + 0.1, ease: EASE_OUT }}
                style={{ originY: 0 }}
              />
              <motion.span
                className="timeline-dot"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.12 + 0.15, ease: EASE_OUT }}
              />
            </div>
          )}

          <motion.div
            whileHover={canHover ? hoverLift : undefined}
            style={{ width: '100%' }}
          >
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
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

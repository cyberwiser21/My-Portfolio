import React, { useState } from 'react';
import { motion } from 'motion/react';
import { scaleIn, VIEWPORT_ONCE, EASE_OUT, useCanHover } from '../animations/motionVariants';

/**
 * Reactive, responsive Avatar component for Tejas Patil
 * Uses Motion for smooth scale-in reveal and hover physics on pointer devices.
 */
export default function Avatar({
  src = '/Tejas_Patil.jpeg',
  alt = 'Tejas Patil',
  size = 156,
  showStatusDot = true,
  loading = 'eager',
  className = '',
  style = {}
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const canHover = useCanHover();

  return (
    <motion.div
      className={`avatar-interactive-wrapper ${className}`}
      style={{ '--avatar-size': `${size}px`, ...style }}
      title={alt}
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      whileHover={canHover ? { y: -3, scale: 1.03, transition: { duration: 0.25, ease: EASE_OUT } } : undefined}
      whileTap={{ scale: 0.98 }}
    >
      {/* Subtle studio backdrop glow */}
      <div className="avatar-ambient-pulse" aria-hidden="true" />

      {/* Double-bezel Circular Avatar Frame */}
      <div className="avatar-frame">
        <div className="avatar-inner">
          {!imgFailed ? (
            <img
              src={src}
              alt={alt}
              width={size}
              height={size}
              onError={() => setImgFailed(true)}
              className="avatar-img"
              loading={loading}
              decoding="async"
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-secondary) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: `${Math.round(size * 0.35)}px`,
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                userSelect: 'none'
              }}
            >
              TP
            </div>
          )}
        </div>
      </div>

      {/* Reactive Status Indicator */}
      {showStatusDot && (
        <span
          className="avatar-status-dot"
          title="Open for Internships & Opportunities"
          aria-label="Available for work"
        />
      )}
    </motion.div>
  );
}

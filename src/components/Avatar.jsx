import React, { useState } from 'react';

/**
 * Highly reactive, responsive Avatar component for Tejas Patil
 * Includes ambient breathing glow, spring hover physics, online badge, and monogram fallback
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

  return (
    <div
      className={`avatar-interactive-wrapper ${className}`}
      style={{ '--avatar-size': `${size}px`, ...style }}
      title={alt}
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
      </div>
      );
}

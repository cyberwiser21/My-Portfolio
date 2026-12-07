import React from 'react';

/**
 * Lightweight floating toast notification for playful micro-feedback (e.g. Copy Email)
 */
export default function Toast({ visible, message, icon = '✓' }) {
  if (!visible) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <span className="toast-icon" aria-hidden="true">{icon}</span>
      <span>{message}</span>
    </div>
  );
}

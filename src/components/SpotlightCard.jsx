import React, { useRef } from 'react';

/**
 * Interactive card wrapper with a lightweight CSS-variable cursor spotlight.
 * Updates --spotlight-x / --spotlight-y on the DOM node directly (zero React re-renders).
 */
export default function SpotlightCard({
  as: Component = 'div',
  className = '',
  children,
  style = {},
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
}

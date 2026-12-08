import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EASE_OUT } from '../animations/motionVariants';

/**
 * Floating toast notification powered by AnimatePresence.
 */
export default function Toast({ visible, message, icon = '✓' }) {
  return (
    <AnimatePresence>
      {visible && (
        <div className="toast-wrapper" aria-live="polite">
          <motion.div
            className="toast-banner"
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <span className="toast-icon" aria-hidden="true">{icon}</span>
            <span>{message}</span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

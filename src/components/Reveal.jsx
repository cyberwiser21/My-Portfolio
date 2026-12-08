import React from 'react';
import { motion } from 'motion/react';
import {
  EASE_OUT,
  VIEWPORT_ONCE,
  fadeIn,
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  scaleIn
} from '../animations/motionVariants';

const VARIANT_MAP = {
  fadeIn,
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  scaleIn
};

/**
 * Reusable scroll-triggered reveal wrapper powered by Motion for React.
 * Honors <MotionConfig reducedMotion="user"> automatically.
 */
export default function Reveal({
  children,
  delay = 0,
  variant = 'fadeInUp',
  className = '',
  style = {},
  as = 'div',
  ...props
}) {
  const MotionTag = motion[as] || motion.div;
  const selectedVariant = VARIANT_MAP[variant] || fadeInUp;

  const customVariants =
    delay > 0
      ? {
          hidden: selectedVariant.hidden,
          visible: {
            ...selectedVariant.visible,
            transition: {
              ...(selectedVariant.visible?.transition || { duration: 0.5, ease: EASE_OUT }),
              delay: delay / 1000
            }
          }
        }
      : selectedVariant;

  return (
    <MotionTag
      variants={customVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

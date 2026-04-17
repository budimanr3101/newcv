import type { Variants } from "framer-motion";

const easeOut: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

// --- Standard animation variants (GPU-accelerated: transform + opacity) ---

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const heroStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0,
    },
  },
};

// --- Reduced-motion fallback variants (opacity-only, shorter duration) ---

export const reducedFadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
};

export const reducedStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0,
    },
  },
};

/**
 * Returns the appropriate variant based on the user's reduced-motion preference.
 * When reduced motion is preferred, returns an opacity-only fallback.
 * Otherwise returns the full animation variant.
 */
export function getVariant(
  variant: Variants,
  prefersReducedMotion: boolean,
): Variants {
  if (!prefersReducedMotion) return variant;

  // stagger containers keep their stagger but with reduced timing
  if (variant === staggerContainer || variant === heroStagger) {
    return reducedStaggerContainer;
  }

  return reducedFadeIn;
}

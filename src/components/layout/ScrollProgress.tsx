"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin progress bar fixed at the very top of the viewport.
 * Width maps to the page scroll percentage using a GPU-accelerated
 * `scaleX` transform for smooth 60fps rendering.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-aws-orange"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getSkillIcon } from "@/components/icons/SkillIcons";

interface SkillTagProps {
  name: string;
  delay: number;
}

/**
 * Inline badge/pill for an individual skill with optional technology icon.
 * Entrance: fade-in + scale from 0.8 with configurable delay.
 * Hover: scale(1.1) + color shift to AWS orange accent.
 */
export default function SkillTag({ name, delay }: SkillTagProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = getSkillIcon(name);

  const variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3, delay } },
      }
    : {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: {
            duration: 0.4,
            delay,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
          },
        },
      };

  return (
    <motion.span
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-slate-800/60 px-3 py-1 text-sm text-slate-300 transition-all duration-150 hover:scale-110 hover:border-aws-orange/50 hover:bg-aws-orange/10 hover:text-aws-orange"
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />}
      {name}
    </motion.span>
  );
}

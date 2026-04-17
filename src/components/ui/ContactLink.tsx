"use client";

import { motion } from "framer-motion";
import type { ContactMethod } from "@/types/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ContactLinkProps {
  contact: ContactMethod;
  index: number;
}

const ICON_MAP: Record<string, string> = {
  mail: "✉️",
  phone: "📞",
  linkedin: "🔗",
  globe: "🌐",
  "map-pin": "📍",
};

/**
 * Clickable contact link with icon, label, and value.
 * Uses correct protocols (mailto:, tel:) and opens external links in new tabs.
 * Hover: animated underline slides in from left + icon shifts right.
 */
export default function ContactLink({ contact, index }: ContactLinkProps) {
  const prefersReducedMotion = useReducedMotion();

  const variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3, delay: index * 0.05 } },
      }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            delay: index * 0.1,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
          },
        },
      };

  const isClickable = contact.href !== "#";

  const linkProps = contact.isExternal
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  const content = (
    <div className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-all duration-150 hover:border-aws-orange/30 hover:bg-card-hover">
      {/* Icon */}
      <span
        className="text-2xl transition-transform duration-150 group-hover:translate-x-1"
        aria-hidden="true"
      >
        {ICON_MAP[contact.icon] ?? "📧"}
      </span>

      {/* Text */}
      <div className="min-w-0">
        <p className="text-sm font-medium text-muted">{contact.label}</p>
        <p className="relative truncate text-base text-slate-200">
          {contact.value}
          {/* Animated underline */}
          <span className="absolute bottom-0 left-0 h-px w-0 bg-aws-orange transition-all duration-150 group-hover:w-full" />
        </p>
      </div>
    </div>
  );

  if (!isClickable) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <motion.a
      href={contact.href}
      {...linkProps}
      aria-label={`${contact.label}: ${contact.value}`}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className="block"
    >
      {content}
    </motion.a>
  );
}

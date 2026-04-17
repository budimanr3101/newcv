"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Certification } from "@/types/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getCertBadge } from "@/components/icons/CertBadges";

interface CertificationCardProps {
  certification: Certification;
  index: number;
}

/**
 * Card displaying a single certification with badge image and 3D tilt hover effect.
 * AWS certifications receive a subtle accent styling.
 */
export default function CertificationCard({
  certification,
}: CertificationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const BadgeComponent = getCertBadge(certification.id);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const validity = certification.expiryDate
    ? `${certification.issueDate} — ${certification.expiryDate}`
    : `Issued ${certification.issueDate}`;

  return (
    <motion.div
      ref={cardRef}
      className={`flex flex-col items-center rounded-lg border bg-card p-card shadow-card transition-shadow duration-200 hover:shadow-card-hover ${
        certification.isAWS
          ? "border-aws-orange/20"
          : "border-border"
      }`}
      role="article"
      aria-label={`${certification.name} certification from ${certification.issuer}`}
      style={
        prefersReducedMotion
          ? undefined
          : { perspective: 1000, rotateX, rotateY }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Badge image */}
      {BadgeComponent && (
        <div className="mb-4 h-24 w-24 shrink-0">
          <BadgeComponent className="h-full w-full" />
        </div>
      )}

      {/* AWS tag */}
      {certification.isAWS && (
        <span className="mb-2 inline-block rounded-full bg-aws-orange/10 px-2.5 py-0.5 text-xs font-medium text-aws-orange" aria-hidden="true">
          AWS
        </span>
      )}

      <h3 className="text-center text-base font-semibold leading-snug text-slate-100">
        {certification.name}
      </h3>
      <p className="mt-1 text-sm text-muted">{certification.issuer}</p>
      <p className="mt-2 text-xs text-slate-500">{validity}</p>
    </motion.div>
  );
}

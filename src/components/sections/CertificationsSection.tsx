"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import CertificationCard from "@/components/ui/CertificationCard";
import { portfolioData } from "@/data/portfolio";

const { certifications } = portfolioData;

/**
 * Certifications section displaying all 9 certifications in a responsive grid.
 * 3-column on desktop, 2 on tablet, 1 on mobile.
 * Cards stagger in with scale-up + fade-in animation.
 */
export default function CertificationsSection() {
  return (
    <section id="certifications" aria-label="Certifications" className="px-4 py-section">
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <AnimatedSection className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">
            Certifications
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-aws-orange" />
        </AnimatedSection>

        {/* Certifications grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <AnimatedSection key={cert.id} delay={index * 0.08}>
              <CertificationCard certification={cert} index={index} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

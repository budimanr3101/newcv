"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import { portfolioData } from "@/data/portfolio";

const { education } = portfolioData;

/**
 * Education section displaying academic background.
 * Single card with fade-in + slide-up animation.
 */
export default function EducationSection() {
  return (
    <section id="education" aria-label="Education" className="px-4 py-section">
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <AnimatedSection className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">
            Education
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-aws-orange" />
        </AnimatedSection>

        {/* Education card */}
        <AnimatedSection className="mx-auto max-w-2xl">
          <div className="rounded-lg border border-border bg-card p-card shadow-card">
            <div className="flex items-start gap-4">
              <span
                className="mt-1 text-3xl"
                aria-hidden="true"
              >
                🎓
              </span>
              <div>
                <h3 className="text-xl font-bold text-slate-100">
                  {education.degree}
                </h3>
                <p className="mt-1 text-base text-aws-orange">
                  {education.institution}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {education.startDate} — {education.endDate}
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  GPA: <span className="font-semibold text-slate-100">{education.gpa}</span>
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

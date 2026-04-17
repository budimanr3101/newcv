"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SkillCategory from "@/components/ui/SkillCategory";
import { portfolioData } from "@/data/portfolio";

const { skills } = portfolioData;

/**
 * Skills section displaying all 6 skill categories in a responsive grid.
 * 2-column on desktop, 1-column on mobile.
 * Each category enters the viewport with a staggered animation.
 */
export default function SkillsSection() {
  return (
    <section id="skills" aria-label="Technical Skills" className="px-4 py-section">
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <AnimatedSection className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">
            Technical Skills
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-aws-orange" />
        </AnimatedSection>

        {/* Skills grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((category, index) => (
            <AnimatedSection key={category.id} delay={index * 0.1}>
              <SkillCategory category={category} index={index} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

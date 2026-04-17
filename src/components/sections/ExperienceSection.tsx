"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ExperienceCard from "@/components/ui/ExperienceCard";
import { portfolioData } from "@/data/portfolio";

const { experience } = portfolioData;

/**
 * Professional experience timeline section.
 * Desktop: vertical timeline with alternating left/right cards.
 * Mobile: single-column layout.
 * The timeline line draws in as the user scrolls.
 */
export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <section
      id="experience"
      aria-label="Professional Experience"
      ref={sectionRef}
      className="relative px-4 py-section"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <AnimatedSection className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">
            Professional Experience
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-aws-orange" />
        </AnimatedSection>

        {/* Timeline container */}
        <div className="relative">
          {/* Timeline line — center on desktop, left on mobile */}
          <motion.div
            className="absolute top-0 bottom-0 left-4 w-0.5 origin-top bg-aws-orange/30 md:left-1/2 md:-translate-x-px"
            style={{ scaleY: lineScaleY }}
            aria-hidden="true"
          />

          {/* Experience cards */}
          <div className="space-y-12">
            {experience.map((position, index) => {
              const side: "left" | "right" =
                index % 2 === 0 ? "left" : "right";
              const direction = side === "left" ? "right" : "left";

              return (
                <div
                  key={position.id}
                  className={`relative flex items-start md:items-center ${
                    side === "left"
                      ? "md:flex-row"
                      : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-4 top-6 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-aws-orange bg-slate-950 md:left-1/2"
                    aria-hidden="true"
                  />

                  {/* Card — offset from the timeline */}
                  <div className="w-full pl-10 md:w-1/2 md:pl-0 md:pr-8 md:even:pl-8 md:even:pr-0">
                    <AnimatedSection
                      direction={direction}
                      delay={index * 0.1}
                    >
                      <ExperienceCard
                        position={position}
                        index={index}
                        side={side}
                      />
                    </AnimatedSection>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

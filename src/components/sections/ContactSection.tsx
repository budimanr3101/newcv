"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import ContactLink from "@/components/ui/ContactLink";
import { portfolioData } from "@/data/portfolio";

const { contact } = portfolioData;

/**
 * Contact section displaying all contact methods in a responsive grid.
 * Each contact link enters with a staggered animation.
 */
export default function ContactSection() {
  return (
    <section id="contact" aria-label="Contact" className="px-4 py-section">
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <AnimatedSection className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">
            Interested in working together or have a question? Feel free to
            reach out through any of the channels below.
          </p>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-aws-orange" />
        </AnimatedSection>

        {/* Contact links grid */}
        <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
          {contact.map((method, index) => (
            <ContactLink key={method.type} contact={method} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

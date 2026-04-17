"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { portfolioData } from "@/data/portfolio";
import Lanyard from "@/components/ui/Lanyard";
import TrueFocus from "@/components/ui/TrueFocus";
import CountUp from "@/components/ui/CountUp";

const { personal } = portfolioData;

/**
 * Full-viewport hero section with 3D lanyard badge on desktop,
 * profile photo fallback on mobile, and staggered entrance animations.
 */
export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const { scrollYProgress } = useScroll();

  const enableParallax = !isMobile && !prefersReducedMotion;
  const orbY1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const orbY3 = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const container = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
      }
    : {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
      };

  const item = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3 } },
      }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
          },
        },
      };

  const ctaItem = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3 } },
      }
    : {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
          },
        },
      };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden px-4"
    >
      {/* Decorative gradient orbs with parallax */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <motion.div
          className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-aws-orange/10 blur-3xl"
          style={enableParallax ? { y: orbY1 } : undefined}
        />
        <motion.div
          className="absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-aws-orange/5 blur-3xl"
          style={enableParallax ? { y: orbY2 } : undefined}
        />
        <motion.div
          className="absolute bottom-16 left-1/4 h-64 w-64 rounded-full bg-slate-700/20 blur-3xl"
          style={enableParallax ? { y: orbY3 } : undefined}
        />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 md:gap-12">
        {/* Left side — Text content */}
        <motion.div
          className="flex-1 text-center md:text-left md:pr-[320px]"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* Mobile-only profile photo */}
          {isMobile && (
            <motion.div
              className="mx-auto mb-8 flex items-center justify-center md:hidden"
              variants={item}
            >
              <div className="relative">
                <div
                  className="absolute -inset-1 rounded-full bg-gradient-to-br from-aws-orange/60 via-aws-orange/20 to-slate-600/30 blur-sm"
                  aria-hidden="true"
                />
                <div className="relative rounded-full bg-gradient-to-br from-aws-orange to-amber-600 p-[3px]">
                  <div className="rounded-full bg-slate-950 p-[3px]">
                    <Image
                      src="/images/profile.jpg"
                      alt={`Profile photo of ${personal.name}`}
                      width={160}
                      height={160}
                      className="h-36 w-36 rounded-full object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <motion.h1
            className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl md:text-6xl lg:text-7xl"
            variants={item}
          >
            {personal.name}
          </motion.h1>

          <motion.p
            className="mt-4 text-xl font-semibold text-aws-orange sm:text-2xl md:text-3xl"
            variants={item}
          >
            {personal.title}
          </motion.p>

          <motion.div
            className="mt-3"
            variants={item}
          >
            <TrueFocus
              sentence={personal.tagline}
              blurAmount={4}
              borderColor="#FF9900"
              glowColor="rgba(255, 153, 0, 0.5)"
              animationDuration={0.5}
              pauseBetweenAnimations={1.5}
              className="text-lg text-slate-300 sm:text-xl"
            />
          </motion.div>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg md:mx-0"
            variants={item}
          >
            {personal.summary}
          </motion.p>

          {/* Stats counter cards */}
          <motion.div
            className="mt-8 grid grid-cols-3 gap-4 md:gap-3"
            variants={item}
          >
            <div className="rounded-lg border border-slate-700/50 bg-slate-800/40 px-4 py-3 text-center backdrop-blur-sm">
              <CountUp end={5} suffix="+" className="text-2xl font-bold text-aws-orange sm:text-3xl" />
              <p className="mt-1 text-xs text-slate-400">Years Experience</p>
            </div>
            <div className="rounded-lg border border-slate-700/50 bg-slate-800/40 px-4 py-3 text-center backdrop-blur-sm">
              <CountUp end={9} className="text-2xl font-bold text-aws-orange sm:text-3xl" />
              <p className="mt-1 text-xs text-slate-400">Certifications</p>
            </div>
            <div className="rounded-lg border border-slate-700/50 bg-slate-800/40 px-4 py-3 text-center backdrop-blur-sm">
              <CountUp end={5} suffix="+" className="text-2xl font-bold text-aws-orange sm:text-3xl" />
              <p className="mt-1 text-xs text-slate-400">Major Clients</p>
            </div>
          </motion.div>

          <motion.div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start" variants={ctaItem}>
            <button
              onClick={scrollToContact}
              aria-label="Get in Touch — scroll to contact section"
              className="inline-block rounded-lg bg-aws-orange px-8 py-3 text-base font-semibold text-slate-950 transition-all duration-150 hover:scale-105 hover:shadow-glow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aws-orange sm:text-lg"
            >
              Get in Touch
            </button>
            <a
              href="/Budiman_Rahardjo_CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border-2 border-aws-orange px-8 py-3 text-base font-semibold text-aws-orange transition-all duration-150 hover:scale-105 hover:bg-aws-orange/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aws-orange sm:text-lg"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download CV
            </a>
          </motion.div>
        </motion.div>

        {/* Right side — Lanyard ID Card (desktop only) */}
        {!isMobile && (
          <motion.div
            className="pointer-events-auto fixed right-[4%] z-30 hidden md:block lg:right-[8%] xl:right-[12%]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ width: 300, height: "75vh", top: 52 }}
          >
            <Lanyard className="h-full w-full" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

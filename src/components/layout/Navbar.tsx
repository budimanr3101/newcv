"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import MobileMenu from "./MobileMenu";
import GooeyNav from "@/components/ui/GooeyNav";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Fixed navigation bar with GooeyNav bubble effect on desktop,
 * scroll-aware background, and responsive hamburger menu.
 */
export default function Navbar() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useScrollSpy(sectionIds);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeSectionIndex = useMemo(
    () => NAV_ITEMS.findIndex((item) => item.id === activeSection),
    [activeSection]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  }, []);

  const gooeyItems = useMemo(
    () =>
      NAV_ITEMS.map((item) => ({
        label: item.label,
        onClick: () => scrollToSection(item.id),
      })),
    [scrollToSection]
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-slate-900/95 backdrop-blur-md shadow-card"
          : "bg-transparent"
      }`}
    >
      <div
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo / Name */}
        <button
          onClick={() => scrollToSection("hero")}
          className="text-lg font-bold text-slate-100 transition-colors hover:text-aws-orange"
          aria-label="Budiman Rahardjo — scroll to top"
        >
          BR
        </button>

        {/* Desktop — GooeyNav */}
        <div className="hidden md:block">
          <GooeyNav
            items={gooeyItems}
            activeIndex={activeSectionIndex >= 0 ? activeSectionIndex : 0}
            particleCount={12}
            animationTime={500}
            timeVariance={200}
            particleDistances={[70, 10]}
            particleR={80}
            colors={[1, 1, 1, 1, 1, 1, 1, 1]}
          />
        </div>

        {/* Hamburger button (mobile) */}
        <button
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="flex flex-col items-center justify-center gap-1.5 p-2 md:hidden"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`block h-0.5 w-5 bg-slate-100 transition-transform duration-200 ${
              isMobileMenuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-slate-100 transition-opacity duration-200 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-slate-100 transition-transform duration-200 ${
              isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu overlay */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeSection={activeSection}
        navItems={NAV_ITEMS.map((item) => ({ id: item.id, label: item.label }))}
        onNavigate={scrollToSection}
      />
    </header>
  );
}

# Implementation Plan: Portfolio Website

## Overview

Build a single-page portfolio website for Budiman Rahardjo (AWS Cloud Engineer) using Next.js App Router, Tailwind CSS, and Framer Motion. The implementation proceeds incrementally: project scaffolding → data layer → shared utilities and hooks → layout components → content sections → animations and polish → SEO and accessibility → testing → build verification. Each task builds on the previous, ensuring no orphaned code.

## Tasks

- [x] 1. Project scaffolding and configuration
  - [x] 1.1 Initialize Next.js project with TypeScript, Tailwind CSS, and App Router
    - Run `npx create-next-app@latest` with TypeScript and Tailwind enabled
    - Install dependencies: `framer-motion`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `fast-check`
    - Configure `next.config.mjs` with `output: 'export'` for static site generation
    - Configure `tailwind.config.ts` with custom theme: dark slate palette, AWS orange accent (#FF9900), Inter and JetBrains Mono font families, responsive breakpoints (768px, 1024px), and consistent spacing/border-radius/shadow tokens
    - Set up `src/app/globals.css` with Tailwind directives and CSS custom properties for theme colors
    - Set up `vitest.config.ts` with jsdom environment, setup files, and coverage targets
    - _Requirements: 10.3, 10.4, 11.1, 11.2, 11.3_

  - [x] 1.2 Configure fonts with next/font
    - Load Inter (body) and JetBrains Mono (code accents) via `next/font/google` in `src/app/layout.tsx`
    - Set `display: 'swap'` and configure Tailwind `fontFamily` with fallback system fonts
    - _Requirements: 10.4, 11.2_

- [x] 2. Data layer and type definitions
  - [x] 2.1 Create TypeScript interfaces for portfolio data
    - Create `src/types/portfolio.ts` with interfaces: `ExperiencePosition`, `SubProject`, `SkillCategoryData`, `Certification`, `Education`, `ContactMethod`, `PortfolioData`
    - _Requirements: 3.1, 3.3, 4.1, 5.1, 5.2, 6.1, 7.1_

  - [x] 2.2 Create static data file with all CV content
    - Create `src/data/portfolio.ts` exporting `portfolioData` constant of type `PortfolioData`
    - Populate all 5 experience positions in reverse chronological order with sub-projects for Cloud Engineer role
    - Populate all 6 skill categories with individual skill items
    - Populate all 9 certifications with AWS flag, issuer, and validity dates
    - Populate education entry (Bachelor of IT, Mercu Buana, 2012–2016, GPA 3.67)
    - Populate all 5 contact methods with correct protocol links (mailto:, tel:, https://)
    - _Requirements: 1.1, 3.1, 3.3, 3.5, 4.1, 5.1, 5.2, 6.1, 7.1_

- [x] 3. Shared animation variants and custom hooks
  - [x] 3.1 Create Framer Motion animation variants
    - Create `src/components/animations/variants.ts` with shared variants: `fadeInUp`, `fadeInLeft`, `fadeInRight`, `staggerContainer`, `scaleIn`, `heroStagger`
    - All variants use GPU-accelerated properties (transform, opacity) with easeOut cubic bezier
    - Include reduced-motion fallback variants (opacity-only, 0.3s duration)
    - _Requirements: 8.2, 13.3_

  - [x] 3.2 Implement useReducedMotion hook
    - Create `src/hooks/useReducedMotion.ts` that checks `prefers-reduced-motion: reduce` media query
    - Return boolean, listen for changes so users can toggle the setting at runtime
    - _Requirements: 13.3_

  - [x] 3.3 Implement useScrollSpy hook
    - Create `src/hooks/useScrollSpy.ts` using Intersection Observer API
    - Accept array of section IDs, return the ID of the most-visible section
    - Use threshold of 0.3 (30% visibility)
    - Fallback: return first section ID if IntersectionObserver is unavailable
    - _Requirements: 2.4_

  - [x] 3.4 Write property test for useScrollSpy (Property 1)
    - **Property 1: Scroll spy returns the correct active section**
    - Generate random section positions and scroll offsets, verify the hook returns the most-visible section
    - **Validates: Requirements 2.4**

- [x] 4. Layout components
  - [x] 4.1 Implement AnimatedSection wrapper component
    - Create `src/components/ui/AnimatedSection.tsx` using Framer Motion `useInView` with 0.2 threshold
    - Accept `direction` prop ('up', 'left', 'right') and `delay` prop
    - Render children unconditionally (animations are progressive enhancement)
    - Respect `useReducedMotion` — fall back to simple opacity fade
    - _Requirements: 8.1, 8.2, 10.5, 13.3_

  - [x] 4.2 Implement ScrollProgress indicator
    - Create `src/components/layout/ScrollProgress.tsx` using Framer Motion `useScroll`
    - Render thin bar at top of viewport with width mapped to scroll percentage
    - Use AWS orange accent color, GPU-accelerated via `scaleX` transform
    - _Requirements: 8.4_

  - [x] 4.3 Implement Navbar with scroll awareness
    - Create `src/components/layout/Navbar.tsx` with fixed positioning (z-50)
    - Transparent background at top, solid `bg-slate-900/95` with backdrop-blur when scrolled past hero
    - Navigation links for all 6 sections with smooth scroll via `scrollIntoView`
    - Active section indicator using Framer Motion `layoutId` animated underline
    - Integrate `useScrollSpy` for active section detection
    - Collapse to hamburger icon below 768px
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 13.4_

  - [x] 4.4 Implement MobileMenu overlay
    - Create `src/components/layout/MobileMenu.tsx` with AnimatePresence slide-down animation
    - Stagger link entrance with 50ms delay between each
    - Close on link click, Escape key press
    - Implement focus trap for accessibility
    - _Requirements: 2.5, 2.6, 13.2, 13.4_

  - [x] 4.5 Implement ParticleBackground
    - Create `src/components/ui/ParticleBackground.tsx` with floating animated particles
    - Semi-transparent circles in AWS orange and slate colors with infinite loop animation
    - Reduce particle count on mobile (< 768px)
    - Disable completely when `prefers-reduced-motion` is active
    - Fixed position behind content, use `will-change: transform` for GPU acceleration
    - _Requirements: 11.5, 9.4, 13.3_

  - [x] 4.6 Implement Footer component
    - Create `src/components/layout/Footer.tsx` with credits and copyright
    - Use semantic `<footer>` element
    - _Requirements: 13.1_

- [x] 5. Checkpoint — Verify layout components
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Content section components
  - [x] 6.1 Implement HeroSection
    - Create `src/components/sections/HeroSection.tsx` with full viewport height (`min-h-screen`)
    - Staggered entrance animation: name (0ms) → title (200ms) → tagline (400ms) → summary (600ms) → CTA button (800ms)
    - CTA button "Get in Touch" scrolls to Contact section with smooth scroll
    - CTA hover: `scale(1.05)` + box-shadow glow in AWS orange (150ms transition)
    - AWS cloud-themed decorative gradient orbs
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

  - [x] 6.2 Implement ExperienceCard component
    - Create `src/components/ui/ExperienceCard.tsx` rendering company name, job title, date range, achievements list
    - Render sub-projects section for Cloud Engineer role when `subProjects` exists
    - Display "Present" for null `endDate`
    - Hover effect: `translateY(-4px)` + elevated shadow (200ms transition)
    - Border-left accent in AWS orange
    - _Requirements: 3.3, 3.4, 3.5_

  - [ ] 6.3 Write property test for ExperienceCard (Property 3)
    - **Property 3: Experience card renders all required fields**
    - Generate random `ExperiencePosition` objects, verify all fields appear in rendered output
    - **Validates: Requirements 3.3**

  - [x] 6.4 Implement ExperienceSection
    - Create `src/components/sections/ExperienceSection.tsx` with section id="experience"
    - Desktop: vertical timeline with alternating left/right cards; Mobile: single-column
    - Timeline line draws in as user scrolls (Framer Motion `useScroll` + `scaleY`)
    - Each card wrapped in AnimatedSection with staggered delay
    - Render all 5 positions from `portfolioData.experience`
    - _Requirements: 3.1, 3.2, 3.3, 3.5, 9.3_

  - [ ]* 6.5 Write property test for experience ordering (Property 2)
    - **Property 2: Experience positions are rendered in reverse chronological order**
    - Generate random lists of `ExperiencePosition` with varying dates, verify rendered order is reverse chronological
    - **Validates: Requirements 3.1**

  - [x] 6.6 Implement SkillTag component
    - Create `src/components/ui/SkillTag.tsx` as inline badge/pill
    - Entrance: fade-in + scale from 0.8 with configurable delay
    - Hover: `scale(1.1)` + color shift to AWS orange accent (150ms)
    - _Requirements: 4.3, 4.5_

  - [x] 6.7 Implement SkillCategory component
    - Create `src/components/ui/SkillCategory.tsx` rendering category name heading and SkillTag children
    - Tags cascade in with 50–100ms stagger delay
    - _Requirements: 4.1, 4.3, 4.4_

  - [ ]* 6.8 Write property test for SkillCategory (Property 4)
    - **Property 4: Skill category renders all skill tags**
    - Generate random `SkillCategoryData` objects, verify category name and all skills appear as tags
    - **Validates: Requirements 4.3**

  - [x] 6.9 Implement SkillsSection
    - Create `src/components/sections/SkillsSection.tsx` with section id="skills"
    - 2-column grid on desktop, 1-column on mobile
    - Each SkillCategory enters viewport with staggered animation
    - Render all 6 categories from `portfolioData.skills`
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [x] 6.10 Implement CertificationCard component
    - Create `src/components/ui/CertificationCard.tsx` rendering certification name, issuer, validity period
    - AWS certifications get subtle AWS accent styling based on `isAWS` flag
    - Hover: 3D tilt effect using Framer Motion `rotateX`/`rotateY` based on mouse position (300ms spring, perspective 1000px)
    - _Requirements: 5.2, 5.4_

  - [ ]* 6.11 Write property test for CertificationCard (Property 5)
    - **Property 5: Certification card renders all required fields**
    - Generate random `Certification` objects, verify name, issuer, and validity appear in rendered output
    - **Validates: Requirements 5.2**

  - [x] 6.12 Implement CertificationsSection
    - Create `src/components/sections/CertificationsSection.tsx` with section id="certifications"
    - 3-column grid on desktop, 2 on tablet, 1 on mobile
    - Cards stagger in with scale-up + fade-in animation
    - Render all 9 certifications from `portfolioData.certifications`
    - _Requirements: 5.1, 5.2, 5.3_

  - [x] 6.13 Implement EducationSection
    - Create `src/components/sections/EducationSection.tsx` with section id="education"
    - Single card with fade-in + slide-up animation via AnimatedSection
    - Display degree, institution, date range, GPA
    - _Requirements: 6.1, 6.2_

  - [x] 6.14 Implement ContactLink component
    - Create `src/components/ui/ContactLink.tsx` rendering icon + label + value as clickable link
    - Email: `mailto:` protocol; Phone: `tel:` protocol; External links: `target="_blank"` `rel="noopener noreferrer"`
    - Hover: animated underline slides in from left + icon shifts right (150ms)
    - _Requirements: 7.1, 7.3, 7.4_

  - [ ]* 6.15 Write property test for ContactLink (Property 6)
    - **Property 6: Contact links use correct protocols**
    - Generate random `ContactMethod` objects of each type, verify correct protocol and attributes
    - **Validates: Requirements 7.4**

  - [x] 6.16 Implement ContactSection
    - Create `src/components/sections/ContactSection.tsx` with section id="contact"
    - Heading + grid of contact methods with staggered entrance animation
    - Render all 5 contact methods from `portfolioData.contact`
    - _Requirements: 7.1, 7.2_

- [x] 7. Checkpoint — Verify all section components
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Page composition and wiring
  - [x] 8.1 Compose main page with all sections
    - Wire `src/app/page.tsx` to render all sections in order: HeroSection → ExperienceSection → SkillsSection → CertificationsSection → EducationSection → ContactSection
    - Wrap page content in semantic `<main>` element
    - _Requirements: 1.1, 13.1_

  - [x] 8.2 Complete RootLayout with all persistent elements
    - Update `src/app/layout.tsx` to render Navbar, ScrollProgress, ParticleBackground, and Footer as persistent elements alongside page children
    - Apply dark theme class to `<html>` element
    - Use semantic HTML structure: `<header>` for Navbar, `<main>` for content, `<footer>` for Footer
    - _Requirements: 11.1, 13.1_

  - [x] 8.3 Add parallax scrolling effect
    - Add parallax effect to at least one background/decorative element using Framer Motion `useScroll` + `useTransform`
    - Disable parallax on mobile (< 768px) for performance
    - _Requirements: 8.3, 9.4_

- [x] 9. SEO and metadata
  - [x] 9.1 Configure metadata and Open Graph tags
    - Set page title "Budiman Rahardjo | Cloud Engineer" in root layout metadata export
    - Add meta description summarizing professional profile
    - Add Open Graph tags: title, description, preview image, type
    - Place OG preview image in `public/images/`
    - _Requirements: 12.1, 12.2, 12.3_

  - [x] 9.2 Generate sitemap.xml
    - Create `public/sitemap.xml` with the site URL
    - Ensure compatibility with Vercel deployment
    - _Requirements: 12.4_

- [x] 10. Accessibility hardening
  - [x] 10.1 Add ARIA labels and keyboard navigation
    - Add `aria-label` attributes to all navigation elements and interactive components
    - Ensure all interactive elements (links, buttons, menu) are reachable via Tab key
    - Add `alt` text to all images and icons
    - Verify semantic HTML elements are used throughout (header, nav, main, section, footer)
    - _Requirements: 13.1, 13.2, 13.4, 13.5_

  - [ ]* 10.2 Write property test for WCAG contrast (Property 7)
    - **Property 7: Theme color pairs meet WCAG contrast requirements**
    - Generate color pairs from the theme palette, verify WCAG contrast ratio >= 4.5:1
    - **Validates: Requirements 11.4**

  - [ ]* 10.3 Write property test for reduced motion (Property 8)
    - **Property 8: Reduced motion disables complex animations**
    - Verify animated components disable or simplify animations when `prefers-reduced-motion: reduce` is active
    - **Validates: Requirements 13.3**

- [x] 11. Checkpoint — Full integration verification
  - Ensure all tests pass, ask the user if questions arise.

- [x] 12. Build verification and deployment readiness
  - [x] 12.1 Verify static export build
    - Run `next build` and confirm it succeeds with `output: 'export'`
    - Verify the `out/` directory contains the generated static HTML, CSS, and JS
    - Verify `sitemap.xml` is present in the build output
    - _Requirements: 10.3, 12.4_

- [x] 13. Final checkpoint — All tests pass and build succeeds
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- All animations use GPU-accelerated properties (transform, opacity) for 60fps performance
- The static data layer means no API calls — all content is embedded at build time

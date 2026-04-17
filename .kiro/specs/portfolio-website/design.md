# Design Document: Portfolio Website

## Overview

This design describes a single-page portfolio website for Budiman Rahardjo, an AWS Cloud Engineer with 5+ years of experience. The site is built with Next.js (App Router), Tailwind CSS for styling, and Framer Motion for animations. It deploys to Vercel's free tier as a statically generated site.

The architecture prioritizes three things: impressive scroll-driven animations, a cohesive AWS-themed dark visual identity, and fast load times (Lighthouse 90+, LCP < 2.5s). All CV content — 5 work positions, 9 certifications, 6 skill categories, and education — is rendered from a static data layer with no external API calls.

### Key Design Decisions

1. **Single-page scrolling layout** over multi-page routing — a portfolio this size benefits from continuous scroll with section anchors rather than page transitions. This simplifies navigation, enables scroll-based animations, and reduces route overhead.
2. **Static data file** over CMS or database — all CV content is known at build time. A TypeScript data file provides type safety, zero runtime cost, and no external dependencies.
3. **Framer Motion** for all animations — its `useInView`, `useScroll`, and `useMotionValueEvent` hooks integrate naturally with React and provide GPU-accelerated transforms/opacity out of the box.
4. **Next.js App Router with static export** — `output: 'export'` generates a fully static site compatible with Vercel free tier, with zero serverless function usage.
5. **Dark theme with AWS orange accent** — reinforces the cloud engineering identity. AWS's brand orange (#FF9900) serves as the primary accent against a dark slate background.

## Architecture

### High-Level Architecture

```mermaid
graph TD
    subgraph "Build Time"
        DATA[Static Data Layer<br/>TypeScript constants] --> PAGES[Next.js Pages<br/>App Router]
        PAGES --> SSG[Static Site Generation<br/>next build + export]
    end

    subgraph "Runtime - Browser"
        SSG --> CDN[Vercel CDN<br/>Static Assets]
        CDN --> CLIENT[Client-Side React]
        CLIENT --> FM[Framer Motion<br/>Animation Engine]
        CLIENT --> SCROLL[Scroll Observer<br/>Intersection Observer]
        FM --> GPU[GPU-Accelerated<br/>Transforms + Opacity]
    end

    subgraph "User Interaction"
        SCROLL --> SECTIONS[Section Visibility<br/>Detection]
        SECTIONS --> FM
        SECTIONS --> NAV[Active Nav<br/>Highlighting]
    end
```

### Project Structure

```
portfolio-website/
├── public/
│   ├── images/                  # Static images (OG image, icons)
│   └── sitemap.xml              # Generated sitemap
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout (fonts, metadata, theme)
│   │   ├── page.tsx             # Main page composing all sections
│   │   └── globals.css          # Tailwind directives + custom CSS vars
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx       # Fixed navigation bar
│   │   │   ├── MobileMenu.tsx   # Hamburger menu overlay
│   │   │   ├── Footer.tsx       # Footer with credits
│   │   │   └── ScrollProgress.tsx # Scroll progress indicator
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   ├── CertificationsSection.tsx
│   │   │   ├── EducationSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── ui/
│   │   │   ├── AnimatedSection.tsx    # Reusable scroll-triggered wrapper
│   │   │   ├── ExperienceCard.tsx
│   │   │   ├── CertificationCard.tsx
│   │   │   ├── SkillCategory.tsx
│   │   │   ├── SkillTag.tsx
│   │   │   ├── ContactLink.tsx
│   │   │   └── ParticleBackground.tsx # Animated background particles
│   │   └── animations/
│   │       └── variants.ts            # Shared Framer Motion variants
│   ├── data/
│   │   └── portfolio.ts         # All CV data as typed constants
│   ├── hooks/
│   │   ├── useScrollSpy.ts      # Active section detection
│   │   └── useReducedMotion.ts  # prefers-reduced-motion detection
│   └── types/
│       └── portfolio.ts         # TypeScript interfaces for data
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

### Rendering Strategy

The site uses Next.js static export (`output: 'export'` in `next.config.mjs`). All pages are pre-rendered at build time into static HTML/CSS/JS. This means:

- Zero serverless functions — fully compatible with Vercel free tier limits
- All content is embedded in the HTML at build time
- Client-side JavaScript hydrates for animations and interactivity
- No API routes needed — all data is static

## Components and Interfaces

### Component Hierarchy

```mermaid
graph TD
    LAYOUT[RootLayout] --> PAGE[HomePage]
    LAYOUT --> NAVBAR[Navbar]
    LAYOUT --> SCROLL_PROG[ScrollProgress]
    LAYOUT --> PARTICLES[ParticleBackground]

    PAGE --> HERO[HeroSection]
    PAGE --> EXP[ExperienceSection]
    PAGE --> SKILLS[SkillsSection]
    PAGE --> CERTS[CertificationsSection]
    PAGE --> EDU[EducationSection]
    PAGE --> CONTACT[ContactSection]
    PAGE --> FOOTER[Footer]

    NAVBAR --> MOBILE[MobileMenu]

    EXP --> EXP_CARD[ExperienceCard]
    SKILLS --> SKILL_CAT[SkillCategory]
    SKILL_CAT --> SKILL_TAG[SkillTag]
    CERTS --> CERT_CARD[CertificationCard]
    CONTACT --> CONTACT_LINK[ContactLink]

    HERO --> ANIM_SEC[AnimatedSection]
    EXP --> ANIM_SEC
    SKILLS --> ANIM_SEC
    CERTS --> ANIM_SEC
    EDU --> ANIM_SEC
    CONTACT --> ANIM_SEC
```

### Component Specifications

#### RootLayout (`src/app/layout.tsx`)
- Loads fonts via `next/font/google` (Inter for body, JetBrains Mono for code accents)
- Sets HTML metadata (title, description, Open Graph tags)
- Applies dark theme class to `<html>`
- Wraps children with `<main>` semantic element
- Renders `Navbar`, `ScrollProgress`, and `ParticleBackground` as persistent elements

#### Navbar (`src/components/layout/Navbar.tsx`)
```typescript
interface NavbarProps {}

// State
// - isScrolled: boolean — true when scrollY > hero section height
// - activeSection: string — current section ID from useScrollSpy
// - isMobileMenuOpen: boolean — mobile menu toggle

// Behavior
// - Fixed position at top of viewport (z-50)
// - Transparent background when at top, solid bg-slate-900/95 with backdrop-blur when scrolled
// - Transition between states uses CSS transition (300ms ease)
// - Navigation links: Home, Experience, Skills, Certifications, Education, Contact
// - Each link triggers smooth scroll via scrollIntoView({ behavior: 'smooth' })
// - Active link has animated underline indicator (Framer Motion layoutId)
// - Collapses to hamburger icon below 768px
```

#### MobileMenu (`src/components/layout/MobileMenu.tsx`)
```typescript
interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

// Behavior
// - Full-screen overlay with slide-down animation (Framer Motion AnimatePresence)
// - Links stagger in with 50ms delay between each
// - Clicking a link closes menu and scrolls to section
// - Escape key closes menu
// - Focus trap while open for accessibility
```

#### ScrollProgress (`src/components/layout/ScrollProgress.tsx`)
```typescript
// Uses Framer Motion useScroll() to track scrollYProgress
// Renders a thin bar at the top of the viewport (below navbar)
// Width maps to scroll percentage (0% to 100%)
// Uses AWS orange accent color (#FF9900)
// GPU-accelerated via scaleX transform
```

#### AnimatedSection (`src/components/ui/AnimatedSection.tsx`)
```typescript
interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

// Reusable wrapper that triggers entrance animation when section enters viewport
// Uses Framer Motion useInView with threshold of 0.2 (20% visibility)
// Respects prefers-reduced-motion — falls back to simple opacity fade
// Default animation: fade-in + slide from specified direction (30px offset)
// Duration: 600ms with easeOut
```

#### HeroSection (`src/components/sections/HeroSection.tsx`)
```typescript
// Layout
// - Full viewport height (min-h-screen)
// - Centered content with max-w-4xl
// - Staggered entrance animation sequence:
//   1. Name "Budiman Rahardjo" — fade-in + slide-up (0ms delay)
//   2. Title "AWS Cloud Engineer" — fade-in + slide-up (200ms delay)
//   3. Tagline "5+ Years of Cloud Engineering Excellence" — fade-in + slide-up (400ms delay)
//   4. Professional summary paragraph — fade-in (600ms delay)
//   5. CTA button "Get in Touch" — fade-in + scale (800ms delay)
// - CTA button scrolls to Contact section
// - CTA hover: scale(1.05) + box-shadow glow in AWS orange
// - AWS cloud-themed decorative elements (subtle gradient orbs)
```

#### ExperienceSection (`src/components/sections/ExperienceSection.tsx`)
```typescript
// Layout
// - Section with id="experience"
// - Section heading with animated underline
// - Desktop: vertical timeline with alternating left/right cards
// - Mobile: single-column timeline (cards stack vertically)
// - Each ExperienceCard wrapped in AnimatedSection with staggered delay

// Timeline visual
// - Vertical line in center (desktop) or left edge (mobile)
// - Dot markers at each position
// - Line draws in as user scrolls (Framer Motion useScroll + scaleY)
```

#### ExperienceCard (`src/components/ui/ExperienceCard.tsx`)
```typescript
interface ExperienceCardProps {
  position: ExperiencePosition;
  index: number;
  side: 'left' | 'right';
}

// Renders: company name, job title, date range, achievements list
// For Cloud Engineer role: renders sub-projects section
// Hover effect: translateY(-4px) + elevated shadow (200ms transition)
// Border-left accent in AWS orange
```

#### SkillsSection (`src/components/sections/SkillsSection.tsx`)
```typescript
// Layout
// - Section with id="skills"
// - 2-column grid on desktop, 1-column on mobile
// - Each SkillCategory enters viewport with staggered animation

// Categories rendered from data:
// Cloud & Infrastructure, Containers & Orchestration, Networking & Security,
// Automation & DevOps, Monitoring & Optimization, Programming
```

#### SkillCategory (`src/components/ui/SkillCategory.tsx`)
```typescript
interface SkillCategoryProps {
  category: SkillCategoryData;
  index: number;
}

// Renders category name as heading
// Renders skill items as SkillTag components
// Tags cascade in with 50-100ms stagger delay
```

#### SkillTag (`src/components/ui/SkillTag.tsx`)
```typescript
interface SkillTagProps {
  name: string;
  delay: number;
}

// Renders as inline badge/pill
// Entrance: fade-in + scale from 0.8
// Hover: scale(1.1) + color shift to AWS orange accent
// Transition: 150ms ease
```

#### CertificationsSection (`src/components/sections/CertificationsSection.tsx`)
```typescript
// Layout
// - Section with id="certifications"
// - 3-column grid on desktop, 2 on tablet, 1 on mobile
// - Cards stagger in with scale-up + fade-in
```

#### CertificationCard (`src/components/ui/CertificationCard.tsx`)
```typescript
interface CertificationCardProps {
  certification: Certification;
  index: number;
}

// Renders: certification name, issuing organization, validity period
// AWS certifications get a subtle AWS logo/icon accent
// Hover: 3D tilt effect using Framer Motion rotateX/rotateY based on mouse position
// Tilt calculated from mouse position relative to card center
// Transition: 300ms spring animation
// perspective: 1000px on parent for 3D effect
```

#### EducationSection (`src/components/sections/EducationSection.tsx`)
```typescript
// Layout
// - Section with id="education"
// - Single card with fade-in + slide-up animation
// - Displays: degree, institution, date range, GPA
// - Clean, minimal design — education is a supporting section
```

#### ContactSection (`src/components/sections/ContactSection.tsx`)
```typescript
// Layout
// - Section with id="contact"
// - Heading + grid of contact methods
// - Each ContactLink enters with staggered animation
```

#### ContactLink (`src/components/ui/ContactLink.tsx`)
```typescript
interface ContactLinkProps {
  contact: ContactMethod;
  index: number;
}

// Renders icon + label + value as a clickable link
// Email: mailto: protocol
// Phone: tel: protocol
// External links: target="_blank" rel="noopener noreferrer"
// Hover: animated underline slides in from left + icon shifts right (150ms)
```

#### ParticleBackground (`src/components/ui/ParticleBackground.tsx`)
```typescript
// Renders subtle animated particles/geometric shapes in the background
// Uses Framer Motion for floating animation (infinite loop, ease-in-out)
// Particles are semi-transparent circles/dots in AWS orange and slate colors
// Reduced to fewer particles on mobile (< 768px)
// Completely disabled when prefers-reduced-motion is active
// Fixed position, z-index behind content
// Uses CSS will-change: transform for GPU acceleration
```

### Shared Animation Variants (`src/components/animations/variants.ts`)

```typescript
// fadeInUp — default entrance: opacity 0→1, y 30→0
// fadeInLeft — slide from left: opacity 0→1, x -30→0
// fadeInRight — slide from right: opacity 0→1, x 30→0
// staggerContainer — parent variant with staggerChildren: 0.1
// scaleIn — scale 0.8→1 with opacity 0→1
// heroStagger — custom stagger for hero elements (0.2s between)

// All variants include:
// - duration: 0.6s default
// - ease: [0.25, 0.1, 0.25, 1] (easeOut cubic bezier)
// - Reduced motion fallback: opacity-only transition, duration 0.3s
```

### Custom Hooks

#### useScrollSpy (`src/hooks/useScrollSpy.ts`)
```typescript
function useScrollSpy(sectionIds: string[]): string;

// Uses Intersection Observer API to detect which section is in viewport
// Returns the ID of the currently active section
// Threshold: 0.3 (30% of section visible)
// Updates Navbar active link indicator
```

#### useReducedMotion (`src/hooks/useReducedMotion.ts`)
```typescript
function useReducedMotion(): boolean;

// Checks window.matchMedia('(prefers-reduced-motion: reduce)')
// Returns true if user prefers reduced motion
// Listens for changes (user can toggle setting)
// Used by AnimatedSection and ParticleBackground to disable/simplify animations
```

## Data Models

### TypeScript Interfaces (`src/types/portfolio.ts`)

```typescript
interface ExperiencePosition {
  id: string;
  company: string;
  title: string;
  startDate: string;       // e.g., "Sep 2022"
  endDate: string | null;  // null means "Present"
  achievements: string[];
  subProjects?: SubProject[];
}

interface SubProject {
  name: string;
  description: string;
  achievements: string[];
}

interface SkillCategoryData {
  id: string;
  name: string;
  icon: string;            // Icon identifier for the category
  skills: string[];
}

interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string | null;
  isAWS: boolean;          // Flag for AWS-specific styling
}

interface Education {
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

interface ContactMethod {
  type: 'email' | 'phone' | 'linkedin' | 'website' | 'location';
  label: string;
  value: string;
  href: string;            // Full URL or protocol link
  icon: string;
  isExternal: boolean;     // Opens in new tab if true
}

interface PortfolioData {
  personal: {
    name: string;
    title: string;
    tagline: string;
    summary: string;
  };
  experience: ExperiencePosition[];
  skills: SkillCategoryData[];
  certifications: Certification[];
  education: Education;
  contact: ContactMethod[];
}
```

### Static Data File (`src/data/portfolio.ts`)

The data file exports a single `portfolioData` constant of type `PortfolioData`. All CV content is hardcoded here. This is the single source of truth for all content displayed on the site.

Key data points:
- **5 experience positions** in reverse chronological order
- **6 skill categories** with individual skill items
- **9 certifications** with AWS flag for visual differentiation
- **1 education entry**
- **5 contact methods** with proper protocol links

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Scroll spy returns the correct active section

*For any* set of page sections with known vertical positions and *for any* scroll offset, the `useScrollSpy` hook SHALL return the ID of the section whose visible area within the viewport is greatest (i.e., the most-visible section at that scroll position).

**Validates: Requirements 2.4**

### Property 2: Experience positions are rendered in reverse chronological order

*For any* list of `ExperiencePosition` objects with varying start dates, the `ExperienceSection` SHALL render them in reverse chronological order (most recent first), such that for every adjacent pair of rendered cards, the earlier card's start date is greater than or equal to the later card's start date.

**Validates: Requirements 3.1**

### Property 3: Experience card renders all required fields

*For any* valid `ExperiencePosition` object (with non-empty company, title, date range, and achievements), the `ExperienceCard` component SHALL render output containing the company name, job title, start date, end date (or "Present"), and every achievement string.

**Validates: Requirements 3.3**

### Property 4: Skill category renders all skill tags

*For any* valid `SkillCategoryData` object (with a non-empty name and a non-empty list of skills), the `SkillCategory` component SHALL render the category name and every individual skill string as a visible tag element.

**Validates: Requirements 4.3**

### Property 5: Certification card renders all required fields

*For any* valid `Certification` object (with non-empty name, issuer, and dates), the `CertificationCard` component SHALL render output containing the certification name, issuing organization, and validity period.

**Validates: Requirements 5.2**

### Property 6: Contact links use correct protocols

*For any* valid `ContactMethod` object, the `ContactLink` component SHALL generate an anchor element where: email types use `mailto:` protocol, phone types use `tel:` protocol, and external link types (`linkedin`, `website`) include `target="_blank"` and `rel="noopener noreferrer"` attributes.

**Validates: Requirements 7.4**

### Property 7: Theme color pairs meet WCAG contrast requirements

*For any* text color and background color pair defined in the theme configuration, the computed WCAG 2.1 luminance contrast ratio SHALL be greater than or equal to 4.5:1.

**Validates: Requirements 11.4**

### Property 8: Reduced motion disables complex animations

*For any* animated component in the portfolio, WHEN the `prefers-reduced-motion: reduce` media query is active, the component SHALL either disable animations entirely or fall back to a simple opacity-only transition (no transforms, no parallax, no particle effects).

**Validates: Requirements 13.3**

## Error Handling

### Animation Failure Graceful Degradation
- If Framer Motion fails to load or throws during hydration, all content MUST remain visible in a static layout. Components use CSS as the baseline — animations are progressive enhancement.
- The `AnimatedSection` wrapper renders children unconditionally; animation props are additive.
- `ParticleBackground` is a decorative-only component — if it errors, it renders nothing (error boundary returns `null`).

### Font Loading
- `next/font` handles font loading with `display: 'swap'` to prevent invisible text during load.
- Fallback system fonts are specified in the Tailwind `fontFamily` config.

### Scroll Behavior Fallback
- If `scrollIntoView({ behavior: 'smooth' })` is not supported, the browser falls back to instant scroll — content is still reachable.
- `IntersectionObserver` is widely supported; if unavailable, `useScrollSpy` returns the first section as default, and `AnimatedSection` renders children immediately (no animation gating).

### Image Loading
- All images use Next.js `<Image>` component with `loading="lazy"` for below-fold content.
- OG preview image is a static asset in `public/` — no runtime generation.

### Contact Link Safety
- External links always include `rel="noopener noreferrer"` to prevent tab-napping.
- `mailto:` and `tel:` links degrade gracefully on devices without email clients or phone capability.

## Testing Strategy

### Testing Framework
- **Unit/Component Tests**: Vitest + React Testing Library
- **Property-Based Tests**: fast-check (with Vitest as the runner)
- **E2E/Visual**: Playwright (optional, for Lighthouse and visual regression)

### Unit Tests (Example-Based)
Unit tests cover specific examples, edge cases, and integration points:

1. **HeroSection**: Renders correct name, title, tagline, and summary text
2. **Navbar**: Transitions from transparent to solid background on scroll
3. **Navbar**: Collapses to hamburger menu below 768px
4. **MobileMenu**: Opens/closes with correct animation, traps focus
5. **ExperienceSection**: Renders sub-projects for Cloud Engineer role
6. **SkillsSection**: Renders all 6 category names
7. **CertificationsSection**: Renders all 9 certification names
8. **EducationSection**: Renders degree, institution, dates, GPA
9. **ContactSection**: Renders all 5 contact methods
10. **ScrollProgress**: Maps scrollYProgress to scaleX
11. **SEO metadata**: Page title, OG tags, meta description are correct
12. **Semantic HTML**: Sections use correct semantic elements (header, nav, main, section, footer)
13. **Keyboard navigation**: All interactive elements are focusable and operable
14. **ARIA labels**: Navigation elements have appropriate aria-label attributes
15. **Graceful degradation**: Content visible when animations are disabled

### Property-Based Tests (fast-check)
Each property test runs a minimum of 100 iterations with randomly generated inputs:

1. **Property 1**: Generate random section positions and scroll offsets → verify `useScrollSpy` returns the most-visible section
   - Tag: `Feature: portfolio-website, Property 1: Scroll spy returns the correct active section`

2. **Property 2**: Generate random lists of `ExperiencePosition` with varying dates → verify rendered order is reverse chronological
   - Tag: `Feature: portfolio-website, Property 2: Experience positions are rendered in reverse chronological order`

3. **Property 3**: Generate random `ExperiencePosition` objects → verify all fields appear in rendered output
   - Tag: `Feature: portfolio-website, Property 3: Experience card renders all required fields`

4. **Property 4**: Generate random `SkillCategoryData` objects → verify category name and all skills appear as tags
   - Tag: `Feature: portfolio-website, Property 4: Skill category renders all skill tags`

5. **Property 5**: Generate random `Certification` objects → verify name, issuer, and validity appear in rendered output
   - Tag: `Feature: portfolio-website, Property 5: Certification card renders all required fields`

6. **Property 6**: Generate random `ContactMethod` objects of each type → verify correct protocol and attributes
   - Tag: `Feature: portfolio-website, Property 6: Contact links use correct protocols`

7. **Property 7**: Generate random color pairs from the theme palette → verify WCAG contrast ratio >= 4.5:1
   - Tag: `Feature: portfolio-website, Property 7: Theme color pairs meet WCAG contrast requirements`

8. **Property 8**: Generate random animated component configurations with reduced motion enabled → verify no complex animations
   - Tag: `Feature: portfolio-website, Property 8: Reduced motion disables complex animations`

### Integration / Performance Tests
- Lighthouse CI audit on built site: Performance >= 90, Accessibility >= 90
- LCP measurement: < 2.5s on simulated 4G
- Build verification: `next build` succeeds with `output: 'export'`
- Sitemap generation: `sitemap.xml` exists in build output

### Test Configuration
```
vitest.config.ts:
  - environment: jsdom
  - setupFiles: includes fast-check and testing-library setup
  - coverage: target 80%+ on src/components and src/hooks

fast-check configuration:
  - numRuns: 100 (minimum per property)
  - seed: fixed for reproducibility in CI
```


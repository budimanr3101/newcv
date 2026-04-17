"use client";

import { useState, useEffect, useRef } from "react";

/**
 * Tracks which section is most visible in the viewport using
 * the Intersection Observer API.
 *
 * @param sectionIds - Array of DOM element IDs to observe.
 * @returns The ID of the section with the greatest visible area,
 *          or the first section ID as a fallback.
 */
export function useScrollSpy(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");
  const ratioMap = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    // Reset ratios when section IDs change
    ratioMap.current = new Map(sectionIds.map((id) => [id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratioMap.current.set(entry.target.id, entry.intersectionRatio);
        }

        // Find the section with the highest intersection ratio
        let maxRatio = 0;
        let maxId = sectionIds[0] ?? "";

        for (const [id, ratio] of ratioMap.current) {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            maxId = id;
          }
        }

        setActiveSection(maxId);
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
      },
    );

    const elements: Element[] = [];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        elements.push(el);
      }
    }

    return () => {
      for (const el of elements) {
        observer.unobserve(el);
      }
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeSection;
}

import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import fc from "fast-check";
import { useScrollSpy } from "./useScrollSpy";

/**
 * Feature: portfolio-website, Property 1: Scroll spy returns the correct active section
 * Validates: Requirements 2.4
 *
 * Property: Given random section IDs and random intersection ratios,
 * useScrollSpy returns the section ID with the highest intersection ratio.
 * When ratios are equal, the first section (by iteration order) wins.
 */

// Store observer callbacks so we can trigger them in tests
let observerCallback: IntersectionObserverCallback;
let observedElements: Set<Element>;

// Mock IntersectionObserver
class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "0px";
  readonly thresholds: ReadonlyArray<number> = [];

  constructor(
    callback: IntersectionObserverCallback,
    _options?: IntersectionObserverInit,
  ) {
    observerCallback = callback;
    observedElements = new Set();
  }

  observe(target: Element): void {
    observedElements.add(target);
  }

  unobserve(target: Element): void {
    observedElements.delete(target);
  }

  disconnect(): void {
    observedElements.clear();
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

// Helper to create a fake IntersectionObserverEntry
function createEntry(
  elementId: string,
  ratio: number,
): IntersectionObserverEntry {
  const el = document.getElementById(elementId)!;
  return {
    target: el,
    intersectionRatio: ratio,
    isIntersecting: ratio > 0,
    boundingClientRect: {} as DOMRectReadOnly,
    intersectionRect: {} as DOMRectReadOnly,
    rootBounds: null,
    time: Date.now(),
  };
}

// Arbitrary: generates a non-empty array of unique section IDs
const uniqueSectionIdsArb = fc
  .uniqueArray(
    fc.stringMatching(/^[a-z][a-z0-9-]{0,9}$/),
    { minLength: 1, maxLength: 8 },
  )
  .filter((arr) => arr.length >= 1);

// Arbitrary: generates an array of ratios (0 to 1) matching the length of section IDs
function ratiosArb(count: number) {
  return fc.array(
    fc.double({ min: 0, max: 1, noNaN: true, noDefaultInfinity: true }),
    { minLength: count, maxLength: count },
  );
}

describe("Feature: portfolio-website, Property 1: Scroll spy returns the correct active section", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    document.body.innerHTML = "";
  });

  it("should return the section with the highest intersection ratio", () => {
    fc.assert(
      fc.property(
        uniqueSectionIdsArb.chain((ids) =>
          ratiosArb(ids.length).map((ratios) => ({ ids, ratios })),
        ),
        ({ ids, ratios }) => {
          // Set up DOM elements for each section
          document.body.innerHTML = "";
          for (const id of ids) {
            const el = document.createElement("section");
            el.id = id;
            document.body.appendChild(el);
          }

          // Render the hook
          const { result, unmount } = renderHook(() => useScrollSpy(ids));

          // Simulate the observer firing with the generated ratios
          const entries = ids.map((id, i) => createEntry(id, ratios[i]));
          act(() => {
            observerCallback(entries, {} as IntersectionObserver);
          });

          // Determine expected: the section with the highest ratio.
          // When all ratios are 0, the hook defaults to the first section.
          // When there's a tie, the first section with that max ratio wins
          // (Map iteration order matches insertion order = ids array order).
          let expectedId = ids[0];
          let maxRatio = 0;
          for (let i = 0; i < ids.length; i++) {
            if (ratios[i] > maxRatio) {
              maxRatio = ratios[i];
              expectedId = ids[i];
            }
          }

          expect(result.current).toBe(expectedId);

          unmount();
        },
      ),
      { numRuns: 100 },
    );
  });
});

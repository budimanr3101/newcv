"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

/**
 * TrueFocus — animated text component that focuses on one word at a time
 * with a glowing corner-bracket frame. Ported from ReactBits (MIT).
 * Source: https://github.com/DavidHDev/react-bits
 */

interface TrueFocusProps {
  sentence?: string;
  separator?: string;
  manualMode?: boolean;
  blurAmount?: number;
  borderColor?: string;
  glowColor?: string;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
  className?: string;
}

interface FocusRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function TrueFocus({
  sentence = "True Focus",
  separator = " ",
  manualMode = false,
  blurAmount = 5,
  borderColor = "#FF9900",
  glowColor = "rgba(255, 153, 0, 0.6)",
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  className = "",
}: TrueFocusProps) {
  const words = sentence.split(separator);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastActiveIndex, setLastActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [focusRect, setFocusRect] = useState<FocusRect>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  // Auto-cycle through words
  useEffect(() => {
    if (!manualMode) {
      const interval = setInterval(
        () => {
          setCurrentIndex((prev) => (prev + 1) % words.length);
        },
        (animationDuration + pauseBetweenAnimations) * 1000
      );
      return () => clearInterval(interval);
    }
  }, [manualMode, animationDuration, pauseBetweenAnimations, words.length]);

  // Update focus rectangle position
  useEffect(() => {
    if (currentIndex < 0) return;
    const wordEl = wordRefs.current[currentIndex];
    const containerEl = containerRef.current;
    if (!wordEl || !containerEl) return;

    const parentRect = containerEl.getBoundingClientRect();
    const activeRect = wordEl.getBoundingClientRect();

    setFocusRect({
      x: activeRect.left - parentRect.left,
      y: activeRect.top - parentRect.top,
      width: activeRect.width,
      height: activeRect.height,
    });
  }, [currentIndex, words.length]);

  const handleMouseEnter = useCallback(
    (index: number) => {
      if (manualMode) {
        setLastActiveIndex(index);
        setCurrentIndex(index);
      }
    },
    [manualMode]
  );

  const handleMouseLeave = useCallback(() => {
    if (manualMode && lastActiveIndex !== null) {
      setCurrentIndex(lastActiveIndex);
    }
  }, [manualMode, lastActiveIndex]);

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-wrap items-center justify-center gap-[0.4em] select-none md:justify-start ${className}`}
    >
      {words.map((word, index) => {
        const isActive = index === currentIndex;
        return (
          <span
            key={index}
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            className="relative cursor-pointer font-bold transition-colors"
            style={{
              filter: isActive ? "blur(0px)" : `blur(${blurAmount}px)`,
              transition: `filter ${animationDuration}s ease`,
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            {word}
          </span>
        );
      })}

      {/* Animated focus frame with corner brackets */}
      <motion.div
        className="pointer-events-none absolute"
        animate={{
          x: focusRect.x,
          y: focusRect.y,
          width: focusRect.width,
          height: focusRect.height,
          opacity: currentIndex >= 0 ? 1 : 0,
        }}
        transition={{ duration: animationDuration }}
        style={{ top: 0, left: 0, boxSizing: "content-box" }}
      >
        {/* Top-left corner */}
        <span
          className="absolute -top-2.5 -left-2.5 h-4 w-4 rounded-[3px] border-t-[3px] border-l-[3px]"
          style={{
            borderColor,
            filter: `drop-shadow(0px 0px 4px ${glowColor})`,
          }}
        />
        {/* Top-right corner */}
        <span
          className="absolute -top-2.5 -right-2.5 h-4 w-4 rounded-[3px] border-t-[3px] border-r-[3px]"
          style={{
            borderColor,
            filter: `drop-shadow(0px 0px 4px ${glowColor})`,
          }}
        />
        {/* Bottom-left corner */}
        <span
          className="absolute -bottom-2.5 -left-2.5 h-4 w-4 rounded-[3px] border-b-[3px] border-l-[3px]"
          style={{
            borderColor,
            filter: `drop-shadow(0px 0px 4px ${glowColor})`,
          }}
        />
        {/* Bottom-right corner */}
        <span
          className="absolute -bottom-2.5 -right-2.5 h-4 w-4 rounded-[3px] border-b-[3px] border-r-[3px]"
          style={{
            borderColor,
            filter: `drop-shadow(0px 0px 4px ${glowColor})`,
          }}
        />
      </motion.div>
    </div>
  );
}

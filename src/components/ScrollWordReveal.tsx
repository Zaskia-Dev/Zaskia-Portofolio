"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ScrollWordRevealProps {
  text: string;
  accentWords?: string[];
  className?: string;
}

/**
 * Scroll-scrubbed word illumination in Bricolage Grotesque
 * (Clean bold pink highlights — zero decorative serif italics)
 */
export default function ScrollWordReveal({
  text,
  accentWords = [],
  className = "",
}: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const wordNodes = Array.from(
      el.querySelectorAll<HTMLElement>("[data-scroll-word]")
    );

    if (reduceMotion) {
      wordNodes.forEach((node) => node.style.setProperty("--word-progress", "1"));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    wordNodes.forEach((node) => node.style.setProperty("--word-progress", "0"));

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 86%",
      end: "bottom 42%",
      scrub: 0.4,
      onUpdate: (self) => {
        const progress = self.progress;
        const count = wordNodes.length;
        for (let i = 0; i < count; i++) {
          const local = Math.min(1, Math.max(0, progress * (count + 2) - i));
          wordNodes[i].style.setProperty("--word-progress", local.toFixed(3));
        }
      },
    });

    return () => {
      trigger.kill();
      wordNodes.forEach((node) => node.style.setProperty("--word-progress", "1"));
    };
  }, [text]);

  return (
    <p ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => {
          const clean = word.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
          const isAccent = accentWords.some(
            (aw) => aw.toLowerCase() === clean
          );
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span
                data-scroll-word
                className={`scroll-word ${
                  isAccent ? "text-[#F472B6] font-bold" : ""
                }`}
              >
                {word}
              </span>
              {idx < words.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </span>
    </p>
  );
}

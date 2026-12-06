"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Implements mengto/skills `cinematic-gsap-lenis-motion-system` & `editorial-portfolio-chapters` #12:
 * - Fast dot + smooth lagging outer ring driven by `gsap.quickTo`
 * - Displays concise contextual action labels (`DOSSIER`, `REVEAL`, `DEMO`) on `[data-cursor-label]`
 * - Automatically disabled on coarse pointers (touch) and `prefers-reduced-motion: reduce`
 */
export default function EditorialCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const coarsePointer = window.matchMedia(
      "(pointer: coarse), (hover: none)"
    ).matches;

    if (reduceMotion || coarsePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    gsap.set([dot, ring], { opacity: 0, x: -100, y: -100 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", {
      duration: 0.34,
      ease: "power3.out",
    });
    const ringY = gsap.quickTo(ring, "y", {
      duration: 0.34,
      ease: "power3.out",
    });

    let visible = false;
    let activeTarget: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor-label]"
      );
      if (target !== activeTarget) {
        activeTarget = target || null;
        if (activeTarget) {
          const text = activeTarget.dataset.cursorLabel || "";
          label.textContent = text;
          gsap.to(ring, {
            width: text ? 74 : 44,
            height: text ? 74 : 44,
            backgroundColor: text
              ? "rgba(225, 29, 116, 0.92)"
              : "rgba(255,255,255,0.08)",
            borderColor: "#E11D74",
            duration: 0.28,
            ease: "power3.out",
          });
          gsap.to(dot, { opacity: text ? 0 : 1, duration: 0.2 });
        } else {
          label.textContent = "";
          gsap.to(ring, {
            width: 34,
            height: 34,
            backgroundColor: "transparent",
            borderColor: "rgba(244, 114, 182, 0.55)",
            duration: 0.28,
            ease: "power3.out",
          });
          gsap.to(dot, { opacity: 1, duration: 0.2 });
        }
      }
    };

    const onLeave = () => {
      visible = false;
      activeTarget = null;
      label.textContent = "";
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    const onVisibility = () => {
      if (document.hidden) onLeave();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="editorial-cursor-dot w-2 h-2 rounded-full bg-[#F472B6]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="editorial-cursor-ring w-[34px] h-[34px] rounded-full border border-[#F472B6]/60 flex items-center justify-center"
      >
        <span
          ref={labelRef}
          className="text-[10px] font-mono font-bold tracking-[0.16em] text-white uppercase select-none"
        />
      </div>
    </>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface SignalPreloaderProps {
  onComplete: () => void;
}

/**
 * Clean Editorial Aperture Preloader (Pure B&W + Pink)
 * - Fast ~1.0s numeric counter (00 -> 100)
 * - Splits cleanly upward & downward along a crisp pink hairline
 * - Instant click-to-skip & bypassed under prefers-reduced-motion
 */
export default function SignalPreloader({ onComplete }: SignalPreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const topPanelRef = useRef<HTMLDivElement | null>(null);
  const bottomPanelRef = useRef<HTMLDivElement | null>(null);
  const seamRef = useRef<HTMLDivElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setVisible(false);
      onComplete();
    };

    if (reduceMotion) {
      finish();
      return;
    }

    const state = { val: 0 };
    const tl = gsap.timeline({ onComplete: finish });

    tl.to(state, {
      val: 100,
      duration: 0.9,
      ease: "power2.inOut",
      onUpdate: () => setPercent(Math.round(state.val)),
    })
      .fromTo(
        seamRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: "power2.inOut" },
        0
      )
      .to(
        hudRef.current,
        { opacity: 0, y: -12, duration: 0.25, ease: "power2.in" },
        "+=0.06"
      )
      .to(
        topPanelRef.current,
        { yPercent: -102, duration: 0.72, ease: "power4.inOut" },
        "<0.05"
      )
      .to(
        bottomPanelRef.current,
        { yPercent: 102, duration: 0.72, ease: "power4.inOut" },
        "<"
      )
      .to(seamRef.current, { opacity: 0, duration: 0.28 }, "<0.18");

    const failsafe = window.setTimeout(finish, 2400);

    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => {
        if (!doneRef.current) {
          doneRef.current = true;
          setVisible(false);
          onComplete();
        }
      }}
      className="fixed inset-0 z-[100] pointer-events-auto cursor-pointer select-none overflow-hidden"
    >
      <div
        ref={topPanelRef}
        className="absolute top-0 inset-x-0 h-1/2 bg-[#09090B]"
      />
      <div
        ref={bottomPanelRef}
        className="absolute bottom-0 inset-x-0 h-1/2 bg-[#09090B]"
      />

      <div
        ref={seamRef}
        style={{ transformOrigin: "center center", transform: "scaleX(0)" }}
        className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 bg-[#EC4899] z-20"
      />

      <div
        ref={hudRef}
        className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 px-6 text-center"
      >
        <div className="font-display text-7xl sm:text-9xl font-extrabold tracking-[-0.05em] text-white tabular-nums leading-none">
          {String(percent).padStart(2, "0")}
          <span className="text-[#EC4899]">%</span>
        </div>
        <div className="text-sm font-medium text-zinc-400">
          Zaskia Az Zahra — Portofolio 2026
        </div>
      </div>
    </div>
  );
}

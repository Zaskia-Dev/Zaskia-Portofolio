"use client";

import React, { useEffect, useRef, useState } from "react";

export interface PortraitPoseOption {
  id: string;
  label: string;
  src: string;
  alt: string;
}

interface RevealHoverPortraitProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  priority?: boolean;
  cursorLabel?: string;
  roundedClass?: string;
  poses?: PortraitPoseOption[];
}

/**
 * Pure-White Framed Editorial Portrait with Smooth B&W -> Full Color Spotlight Reveal
 * + Optional Real Photo Pose Switcher & `fetchPriority` optimization (modern-web-guidance)
 */
export default function RevealHoverPortrait({
  src,
  alt,
  caption,
  aspectClass = "aspect-[3/4]",
  priority = false,
  cursorLabel = "WARNA",
  roundedClass = "rounded-2xl",
  poses,
}: RevealHoverPortraitProps) {
  const figureRef = useRef<HTMLElement | null>(null);
  const [colorLocked, setColorLocked] = useState(false);
  const [activePoseId, setActivePoseId] = useState<string>(poses?.[0]?.id || "default");

  const currentPose =
    poses?.find((p) => p.id === activePoseId) || { id: "default", label: "", src, alt };

  useEffect(() => {
    const element = figureRef.current;
    if (!element) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches) return;

    const state = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      radius: 0,
      targetRadius: 0,
      clientX: 0,
      clientY: 0,
      inside: false,
      frame: 0,
    };

    const getRadius = () =>
      Math.min(260, Math.max(150, element.clientWidth * 0.48));

    const updateTarget = (clientX: number, clientY: number) => {
      const rect = element.getBoundingClientRect();
      state.clientX = clientX;
      state.clientY = clientY;
      state.targetX = clientX - rect.left;
      state.targetY = clientY - rect.top;
    };

    const tick = () => {
      state.frame = 0;
      const posEase = reduceMotion.matches ? 1 : 0.1;
      const radEase = reduceMotion.matches ? 1 : 0.14;

      state.x += (state.targetX - state.x) * posEase;
      state.y += (state.targetY - state.y) * posEase;
      state.radius += (state.targetRadius - state.radius) * radEase;

      element.style.setProperty("--reveal-x", `${state.x.toFixed(2)}px`);
      element.style.setProperty("--reveal-y", `${state.y.toFixed(2)}px`);
      element.style.setProperty(
        "--reveal-radius",
        `${state.radius.toFixed(2)}px`
      );

      const unsettled =
        Math.abs(state.targetX - state.x) > 0.15 ||
        Math.abs(state.targetY - state.y) > 0.15 ||
        Math.abs(state.targetRadius - state.radius) > 0.15;

      if (unsettled) {
        state.frame = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!state.frame) state.frame = requestAnimationFrame(tick);
    };

    const onPointerEnter = (e: PointerEvent) => {
      state.inside = true;
      updateTarget(e.clientX, e.clientY);
      if (state.radius < 0.5) {
        state.x = state.targetX;
        state.y = state.targetY;
      }
      state.targetRadius = getRadius();
      schedule();
    };

    const onPointerMove = (e: PointerEvent) => {
      updateTarget(e.clientX, e.clientY);
      if (!state.inside) {
        state.inside = true;
        if (state.radius < 0.5) {
          state.x = state.targetX;
          state.y = state.targetY;
        }
        state.targetRadius = getRadius();
      }
      schedule();
    };

    const hideReveal = () => {
      state.inside = false;
      state.targetRadius = 0;
      schedule();
    };

    const onViewportChange = () => {
      if (!state.inside) return;
      updateTarget(state.clientX, state.clientY);
      state.targetRadius = getRadius();
      schedule();
    };

    element.addEventListener("pointerenter", onPointerEnter);
    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerleave", hideReveal);
    element.addEventListener("pointercancel", hideReveal);
    window.addEventListener("blur", hideReveal);
    window.addEventListener("scroll", onViewportChange, { passive: true });

    const resizeObserver = new ResizeObserver(onViewportChange);
    resizeObserver.observe(element);

    return () => {
      if (state.frame) cancelAnimationFrame(state.frame);
      resizeObserver.disconnect();
      element.removeEventListener("pointerenter", onPointerEnter);
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", hideReveal);
      element.removeEventListener("pointercancel", hideReveal);
      window.removeEventListener("blur", hideReveal);
      window.removeEventListener("scroll", onViewportChange);
    };
  }, []);

  return (
    <div
      className={`bg-[#F5F2EB] frame-brackets-light ${roundedClass} p-3 flex flex-col justify-between h-full border border-[#09090B]/15 shadow-[0_2.8px_2.2px_rgba(0,0,0,0.034),0_6.7px_5.3px_rgba(0,0,0,0.048),0_12.5px_10px_rgba(0,0,0,0.06),0_22.3px_17.9px_rgba(0,0,0,0.072),0_41.8px_33.4px_rgba(0,0,0,0.086),0_100px_80px_rgba(0,0,0,0.12)]`}
    >
      <figure
        ref={figureRef}
        data-reveal-hover
        data-color-locked={colorLocked ? "true" : "false"}
        data-cursor-label={cursorLabel}
        className={`reveal-hover ${aspectClass} w-full bg-white rounded-lg border border-black/10 overflow-hidden flex-1`}
      >
        {/* Subtle Editorial Backdrop Frame Marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 bg-[#09090B] text-[#F5F2EB] text-[10px] font-mono font-bold tracking-[0.14em] uppercase"
        >
          FIG. {poses && poses.length > 1 ? String(poses.findIndex((p) => p.id === currentPose.id) + 1).padStart(2, "0") : "01"} // UPI 2404828
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 z-10 px-2.5 py-1 bg-[#E11D74] text-white text-[10px] font-mono font-bold tracking-[0.14em] uppercase"
        >
          {colorLocked ? "FULL COLOR" : "MONOCHROME"}
        </span>

        {/* Monochrome B&W Base */}
        <img
          src={currentPose.src}
          alt={currentPose.alt}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? undefined : "lazy"}
          decoding="async"
          className="w-full h-full object-cover object-top grayscale contrast-105 transition-transform duration-700 ease-out"
        />

        {/* Pixel-Aligned Natural Full-Color Spotlight Overlay (low priority unless revealed) */}
        <img
          src={currentPose.src}
          alt=""
          aria-hidden="true"
          fetchPriority="low"
          decoding="async"
          className="reveal-hover__overlay w-full h-full object-cover object-top saturate-110"
        />
      </figure>

      <div className="pt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600">
        {poses && poses.length > 1 ? (
          <div
            role="group"
            aria-label="Pilih gaya foto Zaskia"
            className="flex flex-wrap items-center gap-1"
          >
            {poses.map((pose) => {
              const selected = pose.id === currentPose.id;
              return (
                <button
                  key={pose.id}
                  type="button"
                  onClick={() => setActivePoseId(pose.id)}
                  aria-pressed={selected}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                    selected
                      ? "bg-[#09090B] text-white"
                      : "bg-zinc-100 text-zinc-700 hover:bg-[#FCE7F3] hover:text-[#BE185D]"
                  }`}
                >
                  {pose.label}
                </button>
              );
            })}
          </div>
        ) : (
          <span className="font-medium truncate">
            {caption || "Arahkan kursor untuk warna asli"}
          </span>
        )}

        <button
          type="button"
          onClick={() => setColorLocked((v) => !v)}
          aria-pressed={colorLocked}
          className={`shrink-0 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
            colorLocked
              ? "bg-[#09090B] text-white"
              : "bg-[#FCE7F3] text-[#BE185D] hover:bg-[#EC4899] hover:text-white"
          }`}
        >
          {colorLocked ? "Hitam Putih" : "Warna Asli"}
        </button>
      </div>
    </div>
  );
}

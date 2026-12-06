"use client";

import React, { useEffect, useRef } from "react";

interface SignalWaveCanvasProps {
  className?: string;
  intensity?: number;
}

/**
 * Interactive Telecommunication RF Carrier Wave Canvas
 * - Layered monochrome & signal-pink harmonic waves responding to pointer velocity
 * - Adheres to `modern-web-guidance: efficient-background-processing`:
 *   uses content-visibility: auto + `contentvisibilityautostatechange` (plus IntersectionObserver fallback)
 *   to pause/cancel requestAnimationFrame when off-screen, caps DPR at 2, and respects reduced-motion.
 */
export default function SignalWaveCanvas({
  className = "",
  intensity = 1,
}: SignalWaveCanvasProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let rafId = 0;
    let isRendered = true;
    let width = 0;
    let height = 0;

    const pointer = {
      x: 0.5,
      y: 0.5,
      tx: 0.5,
      ty: 0.5,
      energy: 0,
      tEnergy: 0,
    };

    const pulses: { x: number; y: number; r: number; alpha: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const waveSpecs = [
      {
        amp: 26 * intensity,
        freq: 0.0045,
        speed: 0.018,
        yRatio: 0.32,
        color: "rgba(255, 255, 255, 0.09)",
        width: 1,
      },
      {
        amp: 36 * intensity,
        freq: 0.0062,
        speed: -0.024,
        yRatio: 0.48,
        color: "rgba(236, 72, 153, 0.34)",
        width: 1.5,
      },
      {
        amp: 22 * intensity,
        freq: 0.0088,
        speed: 0.031,
        yRatio: 0.56,
        color: "rgba(244, 114, 182, 0.22)",
        width: 1.2,
      },
      {
        amp: 30 * intensity,
        freq: 0.0038,
        speed: 0.014,
        yRatio: 0.72,
        color: "rgba(255, 255, 255, 0.07)",
        width: 1,
      },
    ];

    let t = 0;

    const draw = () => {
      rafId = 0;
      if (!isRendered || document.hidden) return;

      t += 1;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      pointer.tEnergy *= 0.94;
      pointer.energy += (pointer.tEnergy - pointer.energy) * 0.12;

      ctx.clearRect(0, 0, width, height);

      for (const w of waveSpecs) {
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.width;

        const baseY = height * w.yRatio;
        const step = width > 900 ? 12 : 16;
        for (let x = 0; x <= width + step; x += step) {
          const normX = x / width;
          const distToPointer = Math.abs(normX - pointer.x);
          const pointerInfl =
            Math.max(0, 1 - distToPointer * 3.2) *
            pointer.energy *
            34 *
            (pointer.y - 0.5);

          const harmonic =
            Math.sin(x * w.freq + t * w.speed) * w.amp +
            Math.cos(x * w.freq * 1.9 - t * w.speed * 0.7) * (w.amp * 0.38);

          const y = baseY + harmonic + pointerInfl;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r += 5.5;
        p.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(236, 72, 153, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        if (p.alpha < 0.02) pulses.splice(i, 1);
      }

      rafId = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!rafId && isRendered && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isRendered) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.tx = (e.clientX - rect.left) / width;
        pointer.ty = (e.clientY - rect.top) / height;
        pointer.tEnergy = Math.min(1.6, pointer.tEnergy + 0.18);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!isRendered) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pulses.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          r: 8,
          alpha: 0.65,
        });
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const onAutoStateChange = (event: Event) => {
      const skipped = (event as Event & { skipped?: boolean }).skipped;
      isRendered = !skipped;
      if (skipped) stopLoop();
      else startLoop();
    };

    wrap.addEventListener("contentvisibilityautostatechange", onAutoStateChange);

    let observer: IntersectionObserver | null = null;
    if (!("contentVisibility" in document.documentElement.style)) {
      observer = new IntersectionObserver(
        (entries) => {
          isRendered = entries[0]?.isIntersecting ?? true;
          if (isRendered) startLoop();
          else stopLoop();
        },
        { rootMargin: "200px" }
      );
      observer.observe(wrap);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      wrap.removeEventListener("contentvisibilityautostatechange", onAutoStateChange);
      observer?.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [intensity]);

  return (
    <div
      ref={wrapRef}
      style={{
        contentVisibility: "auto",
        containIntrinsicSize: "auto none auto 700px",
      }}
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

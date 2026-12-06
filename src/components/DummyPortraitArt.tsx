"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DummyPortrait } from "@/data/portfolioData";

interface Props {
  portrait: DummyPortrait;
  variant?: "hero" | "card";
}

/**
 * Interactive 3D Mouse-Tilt & Floating Editorial Portrait (Black & White + Pink Rim Light)
 * - Responds to mouse movement with smooth 3D perspective tilt & parallax displacement
 * - Features gentle levitation animation, rotating orbital rings, and twinkling editorial stars
 */
export default function DummyPortraitArt({ portrait, variant = "hero" }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState<{ rx: number; ry: number; px: number; py: number }>({
    rx: 0,
    ry: 0,
    px: 0,
    py: 0,
  });

  const palette = {
    "editorial-crimson": {
      glow: "#EC4899",
      accent: "#F9A8D4",
      suit: "#0B0B0F",
      lapel: "#FFFFFF",
    },
    "magazine-taupe": {
      glow: "#F472B6",
      accent: "#FFFFFF",
      suit: "#14141A",
      lapel: "#FBCFE8",
    },
    "cyber-hacker": {
      glow: "#EC4899",
      accent: "#F472B6",
      suit: "#09090D",
      lapel: "#F4F4F5",
    },
    "academic-researcher": {
      glow: "#F472B6",
      accent: "#FFFFFF",
      suit: "#121217",
      lapel: "#FAFAFA",
    },
  }[portrait.svgAvatarType];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 14).toFixed(2)),
      ry: Number((nx * 16).toFixed(2)),
      px: Number((nx * 18).toFixed(2)),
      py: Number((ny * 14).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1100 }}
      className="relative w-full h-full flex items-end justify-center select-none overflow-visible group cursor-grab active:cursor-grabbing"
    >
      {/* Dynamic Parallax Ambient Pink Glow that follows cursor */}
      <motion.div
        animate={{
          x: tilt.px * 1.4,
          y: tilt.py * 1.4,
          scale: tilt.rx !== 0 || tilt.ry !== 0 ? 1.08 : 1,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
        className="pointer-events-none absolute inset-x-8 top-8 bottom-4 blur-3xl opacity-55 group-hover:opacity-85 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 38%, ${palette.glow} 0%, transparent 70%)`,
        }}
      />

      {/* 3D Tilting & Levitating Portrait Canvas */}
      <motion.div
        key={portrait.id}
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          y: prefersReducedMotion ? 0 : [0, -7, 0],
        }}
        transition={{
          opacity: { duration: 0.35 },
          scale: { duration: 0.4 },
          rotateX: { type: "spring", stiffness: 200, damping: 18 },
          rotateY: { type: "spring", stiffness: 200, damping: 18 },
          y: {
            duration: 4.2,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative z-10 w-full h-full flex items-end justify-center"
      >
        <svg
          viewBox="0 0 480 580"
          className="w-full h-full max-h-[540px] object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.92)]"
          role="img"
          aria-label={`Interactive portrait ${portrait.label} — Zaskia Az Zahra`}
        >
          <defs>
            <linearGradient
              id={`rim-${portrait.id}-${variant}`}
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor={palette.glow} />
              <stop offset="100%" stopColor="#18181B" />
            </linearGradient>
            <linearGradient
              id={`face-shade-${portrait.id}-${variant}`}
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#FAFAFA" />
              <stop offset="65%" stopColor="#E4E4E7" />
              <stop offset="100%" stopColor="#D4D4D8" />
            </linearGradient>
          </defs>

          {/* Animated Rotating Orbital Rings behind Subject */}
          <g opacity="0.6" fill="none">
            <circle
              cx="240"
              cy="230"
              r="156"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeDasharray="4 10"
            >
              {!prefersReducedMotion && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 240 230"
                  to="360 240 230"
                  dur="28s"
                  repeatCount="indefinite"
                />
              )}
            </circle>
            <circle
              cx="240"
              cy="230"
              r="134"
              stroke={palette.glow}
              strokeWidth="1.6"
              strokeDasharray="24 12"
            >
              {!prefersReducedMotion && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="360 240 230"
                  to="0 240 230"
                  dur="22s"
                  repeatCount="indefinite"
                />
              )}
            </circle>
          </g>

          {/* Twinkling 4-Point Editorial Stars */}
          <g transform={`translate(${tilt.px * -0.6}, ${tilt.py * -0.6})`}>
            <path
              d="M358,95 C374,95 374,95 374,72 C374,95 374,95 390,95 C374,95 374,95 374,118 C374,95 374,95 358,95 Z"
              fill="#FFFFFF"
            >
              {!prefersReducedMotion && (
                <animate
                  attributeName="opacity"
                  values="0.4;1;0.4"
                  dur="2.6s"
                  repeatCount="indefinite"
                />
              )}
            </path>
            <path
              d="M92,165 C104,165 104,165 104,148 C104,165 104,165 116,165 C104,165 104,165 104,182 C104,165 104,165 92,165 Z"
              fill={palette.glow}
            >
              {!prefersReducedMotion && (
                <animate
                  attributeName="opacity"
                  values="1;0.35;1"
                  dur="3.1s"
                  repeatCount="indefinite"
                />
              )}
            </path>
          </g>

          {/* Outer Hijab Silhouette with High-Contrast White/Pink Rim Lighting */}
          <path
            d="M164,210 C160,126 320,126 316,210 C324,265 332,320 320,358 C280,380 200,380 160,358 C148,320 156,265 164,210 Z"
            fill="#111115"
            stroke={`url(#rim-${portrait.id}-${variant})`}
            strokeWidth="2.5"
          />

          {/* Tailored Sharp-Shoulder Editorial Blazer */}
          <path
            d="M78,580 L94,412 C110,382 165,368 240,368 C315,368 370,382 386,412 L402,580 Z"
            fill={palette.suit}
            stroke={`url(#rim-${portrait.id}-${variant})`}
            strokeWidth="2.5"
          />

          {/* Architectural Blazer Lapels */}
          <path
            d="M184,370 L240,505 L296,370"
            fill="none"
            stroke={palette.lapel}
            strokeWidth="2.5"
          />
          <polygon
            points="212,370 240,488 268,370"
            fill={palette.lapel}
            opacity="0.95"
          />
          <path
            d="M158,395 L195,435 L182,452 L240,505"
            fill="none"
            stroke="#71717A"
            strokeWidth="1.5"
          />
          <path
            d="M322,395 L285,435 L298,452 L240,505"
            fill="none"
            stroke="#71717A"
            strokeWidth="1.5"
          />

          {/* Neck & Chin Shadow */}
          <path d="M216,285 L216,372 L264,372 L264,285 Z" fill="#D4D4D8" />
          <ellipse
            cx="240"
            cy="296"
            rx="28"
            ry="12"
            fill="#09090B"
            opacity="0.35"
          />

          {/* High-Contrast Monochrome Face with Parallax Eye Tracking */}
          <ellipse
            cx="240"
            cy="224"
            rx="55"
            ry="66"
            fill={`url(#face-shade-${portrait.id}-${variant})`}
            stroke="#18181B"
            strokeWidth="2"
          />

          {/* Hijab Inner Contour Framing Face */}
          <path
            d="M185,212 C204,168 276,168 295,212 C275,190 205,190 185,212 Z"
            fill="#09090B"
          />

          {/* Editorial Eyewear for Pose 3 & 4 */}
          {(portrait.id === "pose-3" || portrait.id === "pose-4") && (
            <g stroke="#09090B" strokeWidth="2.2" fill="rgba(236,72,153,0.12)">
              <rect x="198" y="211" width="36" height="22" rx="2" />
              <rect x="246" y="211" width="36" height="22" rx="2" />
              <line x1="234" y1="221" x2="246" y2="221" />
            </g>
          )}

          {/* Subtle Mouse-Tracking Eyes & Facial Features */}
          <g transform={`translate(${tilt.px * 0.22}, ${tilt.py * 0.18})`}>
            <path
              d="M205,208 Q217,202 229,208"
              stroke="#09090B"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M251,208 Q263,202 275,208"
              stroke="#09090B"
              strokeWidth="2.5"
              fill="none"
            />
            <circle cx="217" cy="221" r="3.8" fill="#09090B" />
            <circle cx="263" cy="221" r="3.8" fill="#09090B" />
            <circle cx="218.2" cy="219.8" r="1.2" fill="#FFFFFF" />
            <circle cx="264.2" cy="219.8" r="1.2" fill="#FFFFFF" />
          </g>

          <path
            d="M240,224 L237,242 L244,244"
            stroke="#52525B"
            strokeWidth="1.6"
            fill="none"
          />
          <ellipse
            cx="203"
            cy="238"
            rx="9"
            ry="4.5"
            fill="#EC4899"
            opacity="0.35"
          />
          <ellipse
            cx="277"
            cy="238"
            rx="9"
            ry="4.5"
            fill="#EC4899"
            opacity="0.35"
          />
          <path
            d="M226,257 Q240,266 254,257"
            stroke="#EC4899"
            strokeWidth="2.8"
            fill="none"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}

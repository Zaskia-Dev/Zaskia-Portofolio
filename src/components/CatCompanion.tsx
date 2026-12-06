"use client";

import React, { useState } from "react";

interface CatCompanionProps {
  src: string;
  name: string;
  messages: string[];
  className?: string;
  sizeClass?: string;
  bubbleSide?: "left" | "right" | "top";
}

/**
 * Interactive Editorial Sticker Cat Companion
 * - Gently bobs at rest (respects prefers-reduced-motion)
 * - Tilts & reacts on hover
 * - Hops playfully, emits floating pink hearts, and cycles cute speech bubbles on click
 */
export default function CatCompanion({
  src,
  name,
  messages,
  className = "",
  sizeClass = "w-24 h-24 sm:w-28 sm:h-28",
  bubbleSide = "top",
}: CatCompanionProps) {
  const [petCount, setPetCount] = useState(0);
  const [hopping, setHopping] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [heartBurstId, setHeartBurstId] = useState(0);

  const activeMessage =
    petCount === 0
      ? messages[0]
      : messages[(petCount - 1) % messages.length];

  const handlePet = () => {
    setPetCount((c) => c + 1);
    setHopping(true);
    setShowBubble(true);
    setHeartBurstId((id) => id + 1);
    window.setTimeout(() => setHopping(false), 380);
    window.setTimeout(() => setShowBubble(false), 2600);
  };

  const bubblePosition =
    bubbleSide === "left"
      ? "right-full mr-2 top-1/2 -translate-y-1/2"
      : bubbleSide === "right"
        ? "left-full ml-2 top-1/2 -translate-y-1/2"
        : "-top-10 left-1/2 -translate-x-1/2";

  return (
    <div className={`relative inline-flex items-end select-none ${className}`}>
      {/* Speech Bubble */}
      <div
        aria-live="polite"
        className={`pointer-events-none absolute ${bubblePosition} z-30 whitespace-nowrap px-3 py-1 rounded-full bg-[#EC4899] text-white text-xs font-bold shadow-lg transition-all duration-300 ${
          showBubble
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-90 translate-y-1"
        }`}
      >
        {activeMessage}
        {petCount > 1 && (
          <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-white/25 text-[10px]">
            ♥ {petCount}
          </span>
        )}
      </div>

      {/* Floating Pink Heart Burst on Click */}
      {heartBurstId > 0 && (
        <div
          key={heartBurstId}
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-30 flex gap-2"
        >
          <span className="animate-heart-float text-[#EC4899] text-sm font-bold">
            ♥
          </span>
          <span
            className="animate-heart-float text-[#F472B6] text-base font-bold"
            style={{ animationDelay: "70ms" }}
          >
            ♥
          </span>
          <span
            className="animate-heart-float text-[#F9A8D4] text-xs font-bold"
            style={{ animationDelay: "140ms" }}
          >
            ♥
          </span>
        </div>
      )}

      {/* Interactive Cat Sticker Button */}
      <button
        type="button"
        onClick={handlePet}
        onMouseEnter={() => setShowBubble(true)}
        onMouseLeave={() => {
          if (!hopping) setShowBubble(false);
        }}
        aria-label={`Elus kucing ${name}`}
        data-cursor-label="PET ♥"
        className={`group relative focus:outline-none transition-transform duration-300 ${
          hopping ? "-translate-y-4 scale-110 rotate-[-4deg]" : "hover:scale-110 hover:rotate-3"
        }`}
      >
        <img
          src={src}
          alt={`Ilustrasi kucing ${name}`}
          loading="lazy"
          className={`${sizeClass} object-contain animate-cat-bob drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)] pointer-events-none`}
        />
      </button>
    </div>
  );
}

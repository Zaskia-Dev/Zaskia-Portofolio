"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  X,
} from "lucide-react";
import {
  VISUAL_DESIGNS_DATA,
  type VisualDesignCategory,
  type VisualDesignItem,
} from "@/data/portfolioData";

const DESIGN_TABS: { id: VisualDesignCategory; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "social-media", label: "Media Sosial" },
  { id: "event-identity", label: "Identitas & Cetak" },
  { id: "poster-certificate", label: "Poster & Sertifikat" },
];

export default function VisualDesignShowcase() {
  const [activeFilter, setActiveFilter] = useState<VisualDesignCategory>("all");
  const [activeDesign, setActiveDesign] = useState<VisualDesignItem | null>(
    null
  );
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);

  const filteredDesigns =
    activeFilter === "all"
      ? VISUAL_DESIGNS_DATA
      : VISUAL_DESIGNS_DATA.filter((item) => item.category === activeFilter);

  const totalAssets = VISUAL_DESIGNS_DATA.reduce(
    (sum, item) => sum + item.assets.length,
    0
  );

  const openLightbox = (item: VisualDesignItem, slideIndex = 0) => {
    setActiveDesign(item);
    setActiveSlideIdx(slideIndex);
  };

  const closeLightbox = () => {
    setActiveDesign(null);
    setActiveSlideIdx(0);
  };

  useEffect(() => {
    if (!activeDesign) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight" && activeDesign.assets.length > 1) {
        setActiveSlideIdx((prev) => (prev + 1) % activeDesign.assets.length);
      } else if (e.key === "ArrowLeft" && activeDesign.assets.length > 1) {
        setActiveSlideIdx(
          (prev) =>
            (prev - 1 + activeDesign.assets.length) % activeDesign.assets.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDesign]);

  const currentAsset = activeDesign
    ? activeDesign.assets[activeSlideIdx] || activeDesign.assets[0]
    : null;

  return (
    <section
      id="visual-design"
      aria-labelledby="visual-design-heading"
      className="deferred-section bg-drafting-paper text-[#09090B] py-20 lg:py-24 border-b border-[#09090B]/15"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#09090B]/15 pb-6">
          <div>
            <span className="font-serif italic text-2xl text-[#E11D74]">
              Graphic Design &amp; Print Collateral
            </span>
            <h2
              id="visual-design-heading"
              className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#09090B] uppercase mt-1"
            >
              Portofolio Desain Visual ({String(VISUAL_DESIGNS_DATA.length).padStart(2, "0")})
              <span className="text-[#E11D74]">.</span>
            </h2>
            <p className="text-sm text-zinc-600 max-w-2xl mt-2 leading-relaxed">
              Kurasi {totalAssets} karya desain publikasi media sosial, identitas
              cetak lanyard &amp; ID card, photostrip dua sisi, poster
              infografis, hingga sertifikat resmi kegiatan himpunan. Klik karya
              untuk melihat resolusi penuh tanpa terpotong.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori portofolio desain visual"
            className="flex flex-wrap gap-2"
          >
            {DESIGN_TABS.map((tab) => {
              const count =
                tab.id === "all"
                  ? VISUAL_DESIGNS_DATA.length
                  : VISUAL_DESIGNS_DATA.filter((d) => d.category === tab.id)
                      .length;
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-mono font-bold transition-colors border ${
                    isSelected
                      ? "bg-[#09090B] text-white border-[#09090B]"
                      : "bg-white text-zinc-700 border-[#09090B]/15 hover:border-[#E11D74] hover:text-[#09090B]"
                  }`}
                >
                  {tab.label}{" "}
                  <span
                    className={isSelected ? "text-[#F472B6]" : "text-[#E11D74]"}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {filteredDesigns.map((item, idx) => {
            const spanClass =
              activeFilter !== "all"
                ? "md:col-span-6"
                : idx === 0
                  ? "md:col-span-12 lg:col-span-7"
                  : idx === 1
                    ? "md:col-span-12 lg:col-span-5"
                    : "md:col-span-6";

            return (
              <article
                key={item.id}
                className={`editorial-project-card group ${spanClass} flex flex-col justify-between bg-white border border-[#09090B]/15 hover:border-[#09090B] shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.08),0px_0px_0px_1px_rgba(25,28,33,0.06)] hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
              >
                {/* Studio Matte Preview Plate (Uncropped native aspect framing) */}
                <div className="p-3 sm:p-4 bg-[#09090B] border-b border-[#09090B]/15 relative">
                  <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/10 text-[11px] font-mono">
                    <span className="text-[#F472B6] font-bold">
                      PLATE {item.number} · {item.formatLabel}
                    </span>
                    <span className="text-zinc-400">{item.year}</span>
                  </div>

                  {item.layoutHint === "dual-feed" && (
                    <div className="grid grid-cols-2 gap-3">
                      {item.assets.map((asset) => (
                        <div
                          key={asset.src}
                          className="aspect-[4/5] bg-[#141418] border border-white/10 overflow-hidden"
                        >
                          <img
                            src={asset.src}
                            alt={asset.alt}
                            loading="lazy"
                            className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {item.layoutHint === "id-lanyard" && (
                    <div className="space-y-3">
                      <div className="h-[290px] sm:h-[320px] bg-[#141418] border border-white/10 p-3 flex items-center justify-center overflow-hidden">
                        <img
                          src={item.assets[0].src}
                          alt={item.assets[0].alt}
                          loading="lazy"
                          className="h-full w-auto max-w-full object-contain group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                        />
                      </div>
                      {item.assets[1] && (
                        <div className="bg-[#141418] border border-white/10 p-2 space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                            {item.assets[1].label} · Klik untuk zoom penuh
                          </div>
                          <div className="w-full overflow-hidden bg-black/40 py-1.5">
                            <img
                              src={item.assets[1].src}
                              alt={item.assets[1].alt}
                              loading="lazy"
                              className="w-full h-auto object-contain"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {item.layoutHint === "dual-strip" && (
                    <div className="space-y-3">
                      <div className="h-[290px] sm:h-[320px] bg-[#141418] border border-white/10 p-3 grid grid-cols-2 gap-3 overflow-hidden">
                        {item.assets.slice(0, 2).map((asset) => (
                          <div
                            key={asset.src}
                            className="h-full flex items-center justify-center overflow-hidden"
                          >
                            <img
                              src={asset.src}
                              alt={asset.alt}
                              loading="lazy"
                              className="h-full w-auto max-w-full object-contain group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                            />
                          </div>
                        ))}
                      </div>
                      {item.assets[2] && (
                        <div className="bg-[#141418] border border-white/10 p-2 space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                            {item.assets[2].label} · Klik untuk zoom penuh
                          </div>
                          <div className="w-full overflow-hidden bg-black/40 py-1.5">
                            <img
                              src={item.assets[2].src}
                              alt={item.assets[2].alt}
                              loading="lazy"
                              className="w-full h-auto object-contain"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {item.layoutHint === "portrait-poster" && (
                    <div className="h-[340px] bg-[#141418] border border-white/10 p-3 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.assets[0].src}
                        alt={item.assets[0].alt}
                        loading="lazy"
                        className="h-full w-auto max-w-full object-contain group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      />
                    </div>
                  )}

                  {item.layoutHint === "landscape-cert" && (
                    <div className="h-[340px] bg-[#141418] border border-white/10 p-4 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.assets[0].src}
                        alt={item.assets[0].alt}
                        loading="lazy"
                        className="w-full h-auto max-h-full object-contain group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      />
                    </div>
                  )}
                </div>

                {/* Editorial Spec Plate */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono font-bold">
                      <span className="px-2 py-0.5 bg-[#FCE7F3] text-[#9D174D]">
                        {item.categoryLabel}
                      </span>
                      <span className="text-zinc-500 truncate">
                        {item.organization}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-[#09090B] leading-snug">
                      <button
                        type="button"
                        onClick={() => openLightbox(item, 0)}
                        className="editorial-card-trigger text-left hover:text-[#E11D74] transition-colors"
                      >
                        {item.title}
                      </button>
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#09090B]/10 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {item.tools.slice(0, 2).map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 bg-[#F5F2EB] text-zinc-700 text-[11px] font-mono font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <span
                      aria-hidden="true"
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 bg-[#09090B] text-white group-hover:bg-[#E11D74] text-xs font-mono font-bold transition-colors"
                    >
                      <span>Lihat Penuh</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Resolution Editorial Lightbox Modal */}
      {activeDesign && currentAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="design-lightbox-title"
          className="fixed inset-0 z-50 bg-[#09090B]/92 flex items-center justify-center p-3 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="w-full max-w-5xl max-h-[92vh] bg-[#111115] border border-white/20 text-white flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Top Bar */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-white/15 flex items-center justify-between gap-4 bg-[#09090B]">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-[#F472B6] font-bold">
                  PLATE {activeDesign.number} · {activeDesign.formatLabel} ·{" "}
                  {activeDesign.year}
                </div>
                <h3
                  id="design-lightbox-title"
                  className="font-display font-bold text-base sm:text-lg text-white truncate"
                >
                  {activeDesign.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup pratinjau desain"
                className="min-w-[44px] min-h-[44px] shrink-0 inline-flex items-center justify-center bg-white/10 hover:bg-[#E11D74] text-white border border-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Stage */}
            <div className="flex-1 overflow-auto bg-[#09090B] p-4 sm:p-6 flex flex-col items-center justify-center min-h-[300px]">
              {currentAsset.isPanoramic ? (
                <div className="w-full space-y-3">
                  <p className="text-xs font-mono text-zinc-400 text-center">
                    Format cetak lanyard panoramik resolusi penuh · geser ke
                    kanan/kiri untuk melihat seluruh detail strip
                  </p>
                  <div className="w-full overflow-x-auto border border-white/15 bg-[#141418] p-4">
                    <img
                      src={currentAsset.src}
                      alt={currentAsset.alt}
                      className="h-24 sm:h-28 w-auto max-w-none"
                    />
                  </div>
                </div>
              ) : (
                <img
                  src={currentAsset.src}
                  alt={currentAsset.alt}
                  className="max-h-[60vh] w-auto max-w-full object-contain border border-white/10"
                />
              )}
            </div>

            {/* Lightbox Bottom Info & Multi-Slide Switcher */}
            <div className="px-4 sm:px-6 py-4 border-t border-white/15 bg-[#111115] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono text-[#F472B6] font-bold">
                  <Layers className="w-3.5 h-3.5" />
                  <span>{currentAsset.label}</span>
                  <span className="text-zinc-500">·</span>
                  <span className="text-zinc-300">
                    {activeDesign.organization}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {activeDesign.summary}
                </p>
              </div>

              {activeDesign.assets.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIdx(
                        (prev) =>
                          (prev - 1 + activeDesign.assets.length) %
                          activeDesign.assets.length
                      )
                    }
                    aria-label="Aset desain sebelumnya"
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-white/10 hover:bg-[#E11D74] text-white border border-white/15 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-2 bg-[#09090B] border border-white/15 text-xs font-mono font-bold tabular-nums">
                    0{activeSlideIdx + 1} / 0{activeDesign.assets.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIdx(
                        (prev) => (prev + 1) % activeDesign.assets.length
                      )
                    }
                    aria-label="Aset desain berikutnya"
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-white/10 hover:bg-[#E11D74] text-white border border-white/15 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

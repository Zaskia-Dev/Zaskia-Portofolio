"use client";

import React, { useEffect, useRef, useState } from "react";
import { PublicationItem } from "@/data/portfolioData";
import { ArrowUpRight, BookOpen, Newspaper } from "lucide-react";

interface PublicationMagazineShelfProps {
  publications: PublicationItem[];
  onOpenProjectRef: (projectRefId: string) => void;
}

interface CoverTheme {
  bg: string;
  text: string;
  badgeBg: string;
  badgeText: string;
  accentBar: string;
  image?: string;
  issueLabel: string;
  highlightStat: string;
}

const COVER_THEMES: Record<string, CoverTheme> = {
  "pub-research-1": {
    bg: "bg-[#F5F2EB]",
    text: "text-[#09090B]",
    badgeBg: "bg-[#2563EB]",
    badgeText: "text-white",
    accentBar: "bg-[#2563EB]",
    image: "/projects/sdn-qos-charts.png",
    issueLabel: "ACCEPTED · JSON SINTA 3",
    highlightStat: "Throughput +62.4% · RTT -82.7%",
  },
  "pub-research-2": {
    bg: "bg-[#FCE7F3]",
    text: "text-[#09090B]",
    badgeBg: "bg-[#E11D74]",
    badgeText: "text-white",
    accentBar: "bg-[#E11D74]",
    image: "/projects/ds-phishing-eval.png",
    issueLabel: "DATA SCIENCE PAPER",
    highlightStat: "ROC-AUC 98.4% · TF-IDF + SVM",
  },
  "pub-research-3": {
    bg: "bg-[#18162B]",
    text: "text-white",
    badgeBg: "bg-[#7C3AED]",
    badgeText: "text-white",
    accentBar: "bg-[#A78BFA]",
    image: "/projects/ai-mec-6g-preview.svg",
    issueLabel: "6G MEC RESEARCH",
    highlightStat: "uRLLC <5 ms · MCDM Offloading",
  },
  "pub-research-4": {
    bg: "bg-[#EAE5DC]",
    text: "text-[#09090B]",
    badgeBg: "bg-[#059669]",
    badgeText: "text-white",
    accentBar: "bg-[#059669]",
    image: "/projects/prokons-smk-topo.png",
    issueLabel: "J-INDEKS · ZERO-COST",
    highlightStat: "18.2× Speed · CAPEX Rp 0",
  },
  "pub-research-ongoing": {
    bg: "bg-[#11141C]",
    text: "text-white",
    badgeBg: "bg-[#E11D74]",
    badgeText: "text-white",
    accentBar: "bg-[#E11D74]",
    image: "/projects/ai-abandoned-object-surveillance.png",
    issueLabel: "ONGOING RESEARCH · 2026",
    highlightStat: "Computer Vision · Abandoned Object",
  },
  "pub-linkedin-1": {
    bg: "bg-[#E11D74]",
    text: "text-white",
    badgeBg: "bg-[#F5F2EB]",
    badgeText: "text-[#09090B]",
    accentBar: "bg-[#F5F2EB]",
    issueLabel: "HMST PRESS · VOL. 01",
    highlightStat: "Pengesahan SOP Kabinet 2025",
  },
  "pub-linkedin-2": {
    bg: "bg-[#FBCFE8]",
    text: "text-[#09090B]",
    badgeBg: "bg-[#09090B]",
    badgeText: "text-white",
    accentBar: "bg-[#E11D74]",
    issueLabel: "HMST PRESS · VOL. 02",
    highlightStat: "Perhim Pengaderan & Pengabdian",
  },
  "pub-linkedin-3": {
    bg: "bg-[#EFF6FF]",
    text: "text-[#09090B]",
    badgeBg: "bg-[#2563EB]",
    badgeText: "text-white",
    accentBar: "bg-[#2563EB]",
    issueLabel: "HMST PRESS · VOL. 03",
    highlightStat: "Musyawarah Mahasiswa (MUMAS)",
  },
  "pub-linkedin-4": {
    bg: "bg-[#F5F2EB]",
    text: "text-[#09090B]",
    badgeBg: "bg-[#09090B]",
    badgeText: "text-white",
    accentBar: "bg-[#E11D74]",
    issueLabel: "HMST PRESS · VOL. 04",
    highlightStat: "Sidang Paripurna HMST",
  },
  "pub-linkedin-5": {
    bg: "bg-[#14141A]",
    text: "text-white",
    badgeBg: "bg-[#F472B6]",
    badgeText: "text-[#09090B]",
    accentBar: "bg-[#EC4899]",
    issueLabel: "HMST PRESS · VOL. 05",
    highlightStat: "Aker/Proker, RAPBO & SMP",
  },
};

type PubFilter = "ALL" | "SCIENTIFIC JOURNAL / PAPER" | "LINKEDIN PUBLICATION";

export default function PublicationMagazineShelf({
  publications,
  onOpenProjectRef,
}: PublicationMagazineShelfProps) {
  const [filter, setFilter] = useState<PubFilter>("ALL");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const paperCount = publications.filter(
    (p) => p.type === "SCIENTIFIC JOURNAL / PAPER"
  ).length;
  const linkedinCount = publications.filter(
    (p) => p.type === "LINKEDIN PUBLICATION"
  ).length;

  const filterTabs: { id: PubFilter; label: string }[] = [
    { id: "ALL", label: `Semua (${publications.length})` },
    { id: "SCIENTIFIC JOURNAL / PAPER", label: `Paper Riset (${paperCount})` },
    { id: "LINKEDIN PUBLICATION", label: `LinkedIn HMST (${linkedinCount})` },
  ];

  const visibleList =
    filter === "ALL"
      ? publications
      : publications.filter((p) => p.type === filter);

  const defaultPub =
    visibleList.find((p) => p.id === "pub-research-1") || visibleList[0];
  const [activeId, setActiveId] = useState<string>(defaultPub?.id || "");

  useEffect(() => {
    if (!visibleList.some((p) => p.id === activeId) && visibleList[0]) {
      setActiveId(visibleList[0].id);
    }
  }, [filter, visibleList, activeId]);

  const activePub =
    visibleList.find((p) => p.id === activeId) || visibleList[0];
  const theme =
    (activePub && COVER_THEMES[activePub.id]) || COVER_THEMES["pub-research-1"];
  const isJournal = activePub?.type === "SCIENTIFIC JOURNAL / PAPER";

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % filterTabs.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + filterTabs.length) % filterTabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = filterTabs.length - 1;
    else return;

    e.preventDefault();
    setFilter(filterTabs[nextIdx].id);
    const btn = tabRefs.current[nextIdx];
    btn?.focus();
    btn?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  return (
    <div id="publications" className="space-y-7">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-white uppercase">
          Publikasi &amp; Paper ({String(publications.length).padStart(2, "0")})
          <span className="text-[#EC4899]">.</span>
        </h2>

        <div
          role="tablist"
          aria-label="Filter kategori publikasi"
          className="tablist-scroll gap-2 pb-1"
        >
          {filterTabs.map((tab, idx) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`pub-tab-${idx}`}
                role="tab"
                type="button"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={(e) => {
                  setFilter(tab.id);
                  e.currentTarget.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  });
                }}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                  active
                    ? "bg-[#EC4899] text-white border-[#EC4899]"
                    : "bg-[#111115] text-zinc-300 border-white/15 hover:border-[#F472B6]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activePub && (
        <div
          role="tabpanel"
          aria-label={`Daftar publikasi ${filter}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* LEFT 5 COLS: 3D-FLIPPING MAGAZINE / JOURNAL COVER */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              key={activePub.id}
              className={`animate-cover-flip relative rounded-3xl p-6 sm:p-7 min-h-[430px] flex flex-col justify-between gap-5 border border-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.65)] overflow-hidden ${theme.bg} ${theme.text}`}
            >
              <div
                aria-hidden="true"
                className={`absolute left-0 top-0 bottom-0 w-2.5 ${theme.accentBar}`}
              />

              <div className="pl-2 flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${theme.badgeBg} ${theme.badgeText}`}
                >
                  {isJournal ? (
                    <BookOpen className="w-3.5 h-3.5" />
                  ) : (
                    <Newspaper className="w-3.5 h-3.5" />
                  )}
                  <span>{theme.issueLabel}</span>
                </span>
                <span className="font-display font-extrabold text-2xl opacity-70">
                  #{activePub.number}
                </span>
              </div>

              <div className="pl-2 space-y-4">
                {theme.image ? (
                  <div className="rounded-2xl overflow-hidden bg-[#09090B] border border-black/10 aspect-[16/10] shadow-md">
                    <img
                      src={theme.image}
                      alt={activePub.title}
                      loading="lazy"
                      fetchPriority="low"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl p-6 border border-current/15 bg-black/[0.04] space-y-3">
                    <div className="text-xs font-bold opacity-75">
                      HMST UPI · {activePub.year}
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] leading-[0.95] uppercase">
                      {theme.highlightStat}
                    </div>
                    <div className="h-1.5 w-14 rounded-full bg-current opacity-80" />
                  </div>
                )}

                <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-[-0.02em] leading-snug line-clamp-3">
                  {activePub.title}
                </h3>

                <p className="text-xs sm:text-sm opacity-80 leading-relaxed line-clamp-3">
                  {activePub.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activePub.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-black/10 text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pl-2 pt-4 border-t border-current/15 flex items-center justify-between gap-3">
                <span className="text-xs font-bold opacity-80">
                  {theme.highlightStat}
                </span>

                {activePub.projectRefId ? (
                  <button
                    type="button"
                    onClick={() => onOpenProjectRef(activePub.projectRefId!)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#09090B] text-white hover:bg-[#EC4899] text-xs font-bold transition-colors shrink-0"
                  >
                    <span>Buka Riset</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                ) : (
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-bold shrink-0 ${theme.badgeBg} ${theme.badgeText}`}
                  >
                    LinkedIn
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: COMPACT COLORFUL INTERACTIVE SHELF */}
          <div className="lg:col-span-7 space-y-2.5">
            {visibleList.map((pub) => {
              const isSelected = pub.id === activePub.id;
              const itemTheme =
                COVER_THEMES[pub.id] || COVER_THEMES["pub-research-1"];
              const itemIsJournal = pub.type === "SCIENTIFIC JOURNAL / PAPER";

              return (
                <button
                  key={pub.id}
                  type="button"
                  onMouseEnter={() => setActiveId(pub.id)}
                  onFocus={() => setActiveId(pub.id)}
                  onClick={() => setActiveId(pub.id)}
                  className={`w-full text-left rounded-2xl p-3.5 sm:p-4 border transition-all duration-300 flex items-center gap-4 ${
                    isSelected
                      ? "bg-[#FCE7F3] text-[#09090B] border-[#EC4899] shadow-[0_12px_32px_rgba(236,72,153,0.25)] translate-x-1.5"
                      : "bg-[#111115] text-white border-white/10 hover:border-[#F472B6]/70 hover:translate-x-1"
                  }`}
                >
                  <div
                    className={`w-12 h-14 rounded-xl shrink-0 overflow-hidden border flex items-center justify-center font-display font-extrabold text-base ${
                      itemTheme.image
                        ? "border-black/15 bg-black"
                        : `${itemTheme.bg} ${itemTheme.text} border-black/10`
                    }`}
                  >
                    {itemTheme.image ? (
                      <img
                        src={itemTheme.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        fetchPriority="low"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{pub.number}</span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          itemIsJournal
                            ? "bg-[#EC4899] text-white"
                            : isSelected
                              ? "bg-[#09090B] text-white"
                              : "bg-white/10 text-[#F472B6]"
                        }`}
                      >
                        {itemIsJournal ? "Paper" : "LinkedIn"} · {pub.year}
                      </span>
                      <span
                        className={`text-xs font-semibold truncate ${
                          isSelected ? "text-[#BE185D]" : "text-zinc-400"
                        }`}
                      >
                        {itemTheme.highlightStat}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-sm sm:text-base leading-snug line-clamp-1">
                      {pub.title}
                    </h3>
                  </div>

                  <ArrowUpRight
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isSelected
                        ? "text-[#EC4899] translate-x-0.5 -translate-y-0.5"
                        : "text-zinc-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

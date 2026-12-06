"use client";

import React, { useEffect, useRef, useState } from "react";
import { ProjectItem } from "@/data/portfolioData";
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  project: ProjectItem | null;
  allProjects?: ProjectItem[];
  onSelectProject?: (project: ProjectItem) => void;
  onClose: () => void;
}

/**
 * Native <dialog> editorial case-study dossier adhering to modern-web-guidance:
 * - Opened via `dialog.showModal()` with native top-layer focus & inert background
 * - Uses declarative `closedby="any"` + pointerdown/pointerup fallback
 * - `overscroll-behavior: contain` in globals.css without mutating body overflow
 * - Includes prev/next dossier stepping without leaving the modal
 */
export default function ProjectModal({
  project,
  allProjects = [],
  onSelectProject,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [activeImg, setActiveImg] = useState<"primary" | "secondary">("primary");

  useEffect(() => {
    setActiveImg("primary");
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (project) {
      if (!dlg.open) {
        dlg.showModal();
      }
      dlg.scrollTo({ top: 0 });
    } else if (dlg.open) {
      dlg.close();
    }
  }, [project]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    const handleClose = () => {
      dlg.returnValue = "";
      onClose();
    };

    dlg.addEventListener("close", handleClose);

    let cleanupFallback: (() => void) | undefined;
    if (
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype)
    ) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dlg.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        if (e.target !== dlg) {
          pressedOutside = false;
          return;
        }
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && e.target === dlg && isOutside(e)) {
          dlg.close();
        }
        pressedOutside = false;
      };
      dlg.addEventListener("pointerdown", onPointerDown);
      dlg.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dlg.removeEventListener("pointerdown", onPointerDown);
        dlg.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dlg.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  const currentIdx = project
    ? allProjects.findIndex((p) => p.id === project.id)
    : -1;
  const hasPrevNext = currentIdx >= 0 && allProjects.length > 1 && onSelectProject;
  const prevProject = hasPrevNext
    ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
    : null;
  const nextProject = hasPrevNext
    ? allProjects[(currentIdx + 1) % allProjects.length]
    : null;

  return (
    <dialog
      ref={dialogRef}
      id="project-case-study-dialog"
      data-lenis-prevent
      aria-labelledby="project-modal-title"
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className="m-auto w-[94vw] max-w-5xl max-h-[90vh] rounded-2xl bg-[#0B0B0F] text-[#F5F3EF] border border-white/20 p-0 overflow-y-auto shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
    >
      {project && (
        <div className="p-6 sm:p-10 lg:p-12 space-y-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-6 border-b border-white/15 pb-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
                <span className="px-2.5 py-0.5 rounded-md bg-[#EC4899] text-white font-bold">
                  No. {project.number}
                </span>
                <span className="text-zinc-200">{project.categoryLabel}</span>
                <span aria-hidden="true">/</span>
                <span>{project.courseOrContext}</span>
              </div>
              <h1
                id="project-modal-title"
                className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white leading-tight"
              >
                {project.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 max-w-2xl">
                {project.subtitle}
              </p>
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Tutup detail projek"
                className="px-4 py-2.5 rounded-xl bg-white text-[#08080A] hover:bg-[#EC4899] hover:text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shrink-0"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Media Plate */}
          <div className="space-y-4">
            <div className="relative bg-black rounded-2xl border border-white/15 aspect-[16/9] flex items-center justify-center overflow-hidden">
              <img
                src={
                  activeImg === "secondary" && project.secondaryImage
                    ? project.secondaryImage
                    : project.image
                }
                alt={project.title}
                fetchPriority="low"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {project.secondaryImage ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveImg("primary")}
                    className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-colors ${
                      activeImg === "primary"
                        ? "bg-white text-[#08080A] font-semibold border-white"
                        : "bg-transparent text-zinc-300 border-white/20 hover:border-white/50"
                    }`}
                  >
                    Fig 01 — Primary View
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImg("secondary")}
                    className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-colors ${
                      activeImg === "secondary"
                        ? "bg-[#EC4899] text-white font-semibold border-[#EC4899]"
                        : "bg-transparent text-zinc-300 border-white/20 hover:border-white/50"
                    }`}
                  >
                    Fig 02 — Technical View
                  </button>
                </div>
              ) : (
                <span className="text-xs font-mono text-zinc-400">
                  Technical Project Showcase — Zaskia Az Zahra
                </span>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider bg-[#EC4899] hover:bg-white text-white hover:text-[#08080A] transition-colors"
                >
                  <span>Open Live HTML5 Demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 rounded-2xl overflow-hidden border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-[#121218]">
            {project.metrics.map((m) => (
              <div key={m.label} className="p-4 sm:p-5">
                <div className="text-xs font-mono text-zinc-400">
                  {m.label}
                </div>
                <div className="mt-1.5 text-xl sm:text-2xl font-display font-extrabold tracking-tight text-[#F472B6]">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Problem & Architecture Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-white/15 pb-8">
            <div className="space-y-2.5">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#F472B6]">
                Problem &amp; Context
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="space-y-2.5 md:border-l md:border-white/15 md:pl-8">
              <h2 className="text-xs font-mono uppercase tracking-wider text-white">
                System Architecture &amp; Solution
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Experimental Findings */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#F472B6]">
              Verified Experimental Findings
            </h2>
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="py-3.5 flex items-baseline gap-4 text-sm sm:text-base text-zinc-200"
                >
                  <span className="font-mono text-xs text-[#F472B6] shrink-0">
                    0{i + 1}
                  </span>
                  <span className="leading-relaxed">{h}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Source Listing */}
          {project.codeSnippet && (
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#060608]">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/15 text-xs font-mono">
                <span className="text-[#F472B6]">
                  {project.codeSnippet.title}
                </span>
                <span className="text-zinc-400 uppercase">
                  {project.codeSnippet.language}
                </span>
              </div>
              <pre className="p-5 text-xs font-mono text-zinc-200 overflow-x-auto leading-relaxed">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* Footer Stack + Prev/Next + Close */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg text-xs font-mono border border-white/20 text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 ml-auto">
              {onSelectProject && prevProject && nextProject && (
                <>
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/20 text-zinc-200 hover:border-[#EC4899] hover:text-white text-xs font-mono font-semibold transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>#{prevProject.number}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/20 text-zinc-200 hover:border-[#EC4899] hover:text-white text-xs font-mono font-semibold transition-colors"
                  >
                    <span>#{nextProject.number}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
              <form method="dialog">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider bg-white text-[#08080A] hover:bg-[#EC4899] hover:text-white transition-colors"
                >
                  Close
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

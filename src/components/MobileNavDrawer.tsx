"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  title: string;
}

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  onNavigate: (id: string, title: string) => void;
  cvUrl: string;
}

/**
 * Native <dialog> mobile navigation drawer following `modern-web-guidance`:
 * - Uses showModal() + declarative `closedby="any"` + outside pointer fallback
 * - Preserves page scroll containment via globals.css rules
 */
export default function MobileNavDrawer({
  open,
  onClose,
  items,
  onNavigate,
  cvUrl,
}: MobileNavDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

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
        pressedOutside = e.target === dlg && isOutside(e);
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

  return (
    <dialog
      ref={dialogRef}
      id="mobile-nav-drawer"
      aria-labelledby="mobile-nav-title"
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className="ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(86vw,340px)] bg-[#09090B] text-white border-l border-white/15 p-6 shadow-2xl"
    >
      <div className="h-full flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <h1
              id="mobile-nav-title"
              className="font-display font-extrabold text-xl tracking-tight text-white"
            >
              zaskia<span className="text-[#EC4899]">.</span>
            </h1>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Tutup menu navigasi"
                className="p-2.5 rounded-xl bg-white/10 hover:bg-[#EC4899] text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>

          <nav aria-label="Menu Mobile">
            <ul className="space-y-2">
              {items.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onClose();
                      onNavigate(item.id, item.title);
                    }}
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#111115] border border-white/10 hover:border-[#EC4899] text-sm font-semibold text-white transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#F472B6]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-3 border-t border-white/15 pt-5">
          <div className="px-3.5 py-2.5 rounded-xl bg-[#EC4899]/15 border border-[#EC4899]/40 text-xs font-semibold text-[#F9A8D4]">
            S1 Sistem Telekomunikasi UPI · Open for Internship 2026
          </div>
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white text-[#09090B] hover:bg-[#EC4899] hover:text-white text-sm font-bold transition-colors"
          >
            <span>Unduh CV Lengkap (PDF)</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </dialog>
  );
}

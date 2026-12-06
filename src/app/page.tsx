"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PROFILE_DATA,
  PROJECTS_DATA,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolioData";
import SignalPreloader from "@/components/SignalPreloader";
import SignalWaveCanvas from "@/components/SignalWaveCanvas";
import RevealHoverPortrait from "@/components/RevealHoverPortrait";
import EditorialCursor from "@/components/EditorialCursor";
import ProjectModal from "@/components/ProjectModal";
import PublicationMagazineShelf from "@/components/PublicationMagazineShelf";
import VisualDesignShowcase from "@/components/VisualDesignShowcase";
import ScrollWordReveal from "@/components/ScrollWordReveal";
import CatCompanion from "@/components/CatCompanion";
import MobileNavDrawer from "@/components/MobileNavDrawer";
import {
  ArrowUpRight,
  ArrowDownRight,
  ArrowUp,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  GraduationCap,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  Menu,
  Pause,
  Phone,
  Play,
  Search,
  Globe,
} from "lucide-react";

const CATEGORY_ACCENTS: Record<
  Exclude<ProjectCategory, "all">,
  { dot: string; bar: string; badge: string; labelColor: string }
> = {
  cybersecurity: {
    dot: "bg-[#E11D74]",
    bar: "bg-[#E11D74]",
    badge: "bg-[#FCE7F3] text-[#9D174D]",
    labelColor: "text-[#E11D74]",
  },
  "sdn-network": {
    dot: "bg-[#2563EB]",
    bar: "bg-[#2563EB]",
    badge: "bg-[#EFF6FF] text-[#1D4ED8]",
    labelColor: "text-[#2563EB]",
  },
  iot: {
    dot: "bg-[#059669]",
    bar: "bg-[#059669]",
    badge: "bg-[#ECFDF5] text-[#047857]",
    labelColor: "text-[#059669]",
  },
  "cloud-telecom": {
    dot: "bg-[#D97706]",
    bar: "bg-[#D97706]",
    badge: "bg-[#FFFBEB] text-[#B45309]",
    labelColor: "text-[#D97706]",
  },
  "ai-datascience": {
    dot: "bg-[#7C3AED]",
    bar: "bg-[#7C3AED]",
    badge: "bg-[#F5F3FF] text-[#6D28D9]",
    labelColor: "text-[#7C3AED]",
  },
};

const CATEGORY_TABS: {
  id: ProjectCategory;
  label: string;
  disciplineTitle: string;
  shortTag: string;
  previewImage: string;
  dotClass: string;
  count: number;
}[] = [
  {
    id: "all",
    label: "Semua",
    disciplineTitle: "Semua Karya",
    shortTag: "Semester 1–4",
    previewImage: "/projects/sdn-mesh16-cisco.png",
    dotClass: "bg-[#E11D74]",
    count: PROJECTS_DATA.length,
  },
  {
    id: "cloud-telecom",
    label: "Cloud & Telko",
    disciplineTitle: "Cloud, Fiber & Telko",
    shortTag: "GCP · Proxmox · OTB",
    previewImage: "/projects/jaso-otb-1.jpg",
    dotClass: "bg-[#D97706]",
    count: PROJECTS_DATA.filter((p) => p.category === "cloud-telecom").length,
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    disciplineTitle: "Cybersecurity",
    shortTag: "Nmap · WPA2 · VT",
    previewImage: "/projects/netsec-nmap-vt-preview.svg",
    dotClass: "bg-[#E11D74]",
    count: PROJECTS_DATA.filter((p) => p.category === "cybersecurity").length,
  },
  {
    id: "sdn-network",
    label: "SDN & Jaringan",
    disciplineTitle: "SDN & Jaringan",
    shortTag: "OpenFlow · ECMP",
    previewImage: "/projects/sdn-mesh16-cisco.png",
    dotClass: "bg-[#2563EB]",
    count: PROJECTS_DATA.filter((p) => p.category === "sdn-network").length,
  },
  {
    id: "iot",
    label: "IoT & Hardware",
    disciplineTitle: "IoT & Hardware",
    shortTag: "ESP32 · MQTT · Sensors",
    previewImage: "/projects/iot-refill-station.png",
    dotClass: "bg-[#059669]",
    count: PROJECTS_DATA.filter((p) => p.category === "iot").length,
  },
  {
    id: "ai-datascience",
    label: "AI & Data",
    disciplineTitle: "AI & Computer Vision",
    shortTag: "Python · CV · ML",
    previewImage: "/projects/ai-abandoned-object-surveillance.png",
    dotClass: "bg-[#7C3AED]",
    count: PROJECTS_DATA.filter((p) => p.category === "ai-datascience").length,
  },
];

const TICKER_ITEMS = [
  "CYBERSECURITY & THREAT INTEL",
  "OPENFLOW 1.3 SDN",
  "INTELLIGENT SURVEILLANCE RESEARCH",
  "GOOGLE CLOUD FOUNDATIONS",
  "FIBER OPTIK OTB & VSWR",
  "SMART IOT & TELEMETRY",
  "PROXMOX VE TYPE-1",
  "PTESOL 550 · CEFR B2",
  "DESAIN VISUAL & HMST",
];

const CONTACT_TOPICS = [
  "Magang Cybersecurity / Network",
  "Proyek IoT & Cloud",
  "Kolaborasi Riset / Paper",
];

const FOCUS_DOMAINS = [
  { code: "01", label: "Cybersecurity" },
  { code: "02", label: "OpenFlow SDN" },
  { code: "03", label: "AI Surveillance" },
  { code: "04", label: "Google Cloud" },
  { code: "05", label: "Internet of Things" },
  { code: "06", label: "Desain Visual" },
];

export default function PortfolioPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const horizTriggerRef = useRef<ScrollTrigger | null>(null);

  const splitStageRef = useRef<HTMLElement | null>(null);
  const splitLeftDoorRef = useRef<HTMLDivElement | null>(null);
  const splitRightDoorRef = useRef<HTMLDivElement | null>(null);
  const splitSeamRef = useRef<HTMLDivElement | null>(null);
  const splitCenterHudRef = useRef<HTMLDivElement | null>(null);
  const splitUnderneathRef = useRef<HTMLDivElement | null>(null);

  const horizSectionRef = useRef<HTMLElement | null>(null);
  const horizTrackRef = useRef<HTMLDivElement | null>(null);
  const horizProgressRef = useRef<HTMLDivElement | null>(null);

  const irisSectionRef = useRef<HTMLElement | null>(null);
  const irisCircleRef = useRef<HTMLDivElement | null>(null);
  const irisHaloRef = useRef<HTMLDivElement | null>(null);
  const irisTextRef = useRef<HTMLDivElement | null>(null);
  const irisOrbitRef = useRef<HTMLDivElement | null>(null);

  const ribbonWrapRef = useRef<HTMLDivElement | null>(null);
  const ribbonRow1Ref = useRef<HTMLDivElement | null>(null);
  const ribbonRow2Ref = useRef<HTMLDivElement | null>(null);

  const shutterTopRef = useRef<HTMLDivElement | null>(null);
  const shutterBottomRef = useRef<HTMLDivElement | null>(null);
  const shutterTextRef = useRef<HTMLDivElement | null>(null);

  const totalProjects = PROJECTS_DATA.length;
  const totalCerts = PROFILE_DATA.certifications.length;
  const totalPubs = PROFILE_DATA.publications.length;

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [reelIndex, setReelIndex] = useState(1);
  const [shutterLabel, setShutterLabel] = useState<string | null>(null);
  const [hoveredDisciplineImg, setHoveredDisciplineImg] = useState<string | null>(
    null
  );
  const [hoveredIndexImg, setHoveredIndexImg] = useState<string>(
    PROJECTS_DATA[0]?.image || "/projects/sdn-mesh16-cisco.png"
  );
  const [archiveViewMode, setArchiveViewMode] = useState<"grid" | "index">(
    "grid"
  );
  const [showFullBioEn, setShowFullBioEn] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);

  const [statCounts, setStatCounts] = useState({
    projects: totalProjects,
    gpa: "3.72",
    ptesol: 550,
    pubs: totalPubs,
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [contactTopic, setContactTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [contactName, setContactName] = useState<string>("");
  const [contactMsg, setContactMsg] = useState<string>("");
  const [mailNotice, setMailNotice] = useState<string>("");

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const ongoingResearchProject = useMemo(
    () =>
      PROJECTS_DATA.find(
        (p) => p.id === "ai-intelligent-surveillance-abandoned-object"
      ) || null,
    []
  );

  const reelProjects = useMemo(() => {
    const featured = PROJECTS_DATA.filter((p) => p.featured);
    const ongoing = featured.find(
      (p) => p.id === "ai-intelligent-surveillance-abandoned-object"
    );
    const others = featured.filter(
      (p) => p.id !== "ai-intelligent-surveillance-abandoned-object"
    );
    if (ongoing && others.length > 0) {
      return [others[0], ongoing, ...others.slice(1, 5)];
    }
    return featured.slice(0, 6);
  }, []);

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchesCat =
        activeCategory === "all" || project.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.courseOrContext.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const isExpandedArchive =
    showAllProjects ||
    archiveViewMode === "index" ||
    activeCategory !== "all" ||
    searchQuery.trim() !== "";
  const displayedProjects = isExpandedArchive
    ? filteredProjects
    : filteredProjects.slice(0, 9);

  const navItems = useMemo(
    () => [
      { id: "selected-work", label: "Karya", title: "Karya Pilihan" },
      { id: "ongoing-research", label: "Riset", title: "Riset Berjalan" },
      { id: "biography", label: "Tentang", title: "Tentang Aku" },
      {
        id: "archive",
        label: `Proyek (${totalProjects})`,
        title: `${totalProjects} Proyek`,
      },
      { id: "visual-design", label: "Desain", title: "Desain Visual" },
      { id: "credentials", label: "Sertifikasi", title: "Sertifikasi" },
      { id: "contact", label: "Kontak", title: "Kontak" },
    ],
    [totalProjects]
  );

  // =========================================================================
  // MOBILE / REDUCED-MOTION CARD-DECK SHUFFLE SYNC (GSAP-OWNED, ZERO REACT STYLE FIGHT)
  // =========================================================================
  useEffect(() => {
    const deck = horizTrackRef.current;
    if (!deck) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktopPinned =
      window.matchMedia("(min-width: 1024px)").matches && !reduceMotion;
    if (isDesktopPinned || horizTriggerRef.current) return;

    const cards = Array.from(
      deck.querySelectorAll<HTMLElement>("[data-reel-card]")
    );
    const activeIdx = reelIndex - 1;

    cards.forEach((card, idx) => {
      const relativePos = idx - activeIdx;
      const baseZ = cards.length - idx;
      let target: gsap.TweenVars;

      if (relativePos < 0) {
        const dir = idx % 2 === 0 ? -1 : 1;
        target = {
          xPercent: dir * 108,
          yPercent: -14,
          y: 0,
          rotation: dir * 10,
          scale: 0.92,
          opacity: 0,
          zIndex: baseZ,
        };
      } else {
        const depth = Math.min(relativePos, 3);
        const tilt =
          relativePos === 0
            ? 0
            : (relativePos % 2 === 1 ? 1.6 : -1.6) * Math.min(relativePos, 2);
        target = {
          xPercent: 0,
          yPercent: 0,
          y: depth * 14,
          rotation: tilt,
          scale: 1 - depth * 0.036,
          opacity: relativePos <= 3 ? 1 - relativePos * 0.14 : 0,
          zIndex: baseZ,
        };
      }

      if (reduceMotion) {
        gsap.set(card, target);
      } else {
        gsap.to(card, {
          ...target,
          duration: 0.55,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [reelIndex, reelProjects.length]);

  // =========================================================================
  // HERO ENTRANCE + EXACT SNAP STAT COUNTERS
  // =========================================================================
  useEffect(() => {
    if (!preloaderDone) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const counters = { p: 0, g: 0, pt: 0, b: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        "[data-hero-box]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
        },
        0
      )
        .fromTo(
          "[data-hero-char]",
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.022,
          },
          0.08
        )
        .to(
          counters,
          {
            p: totalProjects,
            g: 3.72,
            pt: 550,
            b: totalPubs,
            duration: 1.05,
            ease: "power3.out",
            onUpdate: () => {
              setStatCounts({
                projects: Math.round(counters.p),
                gpa: counters.g.toFixed(2),
                ptesol: Math.round(counters.pt),
                pubs: Math.round(counters.b),
              });
            },
            onComplete: () => {
              setStatCounts({
                projects: totalProjects,
                gpa: "3.72",
                ptesol: 550,
                pubs: totalPubs,
              });
            },
          },
          0.16
        );
    }, rootRef);

    return () => ctx.revert();
  }, [preloaderDone, totalProjects, totalPubs]);

  // =========================================================================
  // MASTER LENIS + GSAP SCROLLTRIGGER CHOREOGRAPHY
  // =========================================================================
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!reduceMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const pointerCleanups: (() => void)[] = [];
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      const supportsNativeScrollTimeline =
        typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        CSS.supports("animation-timeline", "scroll()");

      if (progressBarRef.current && !supportsNativeScrollTimeline) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          }
        );
      }

      // DESKTOP PINNED TRANSITIONS
      mm.add("(min-width: 1024px)", () => {
        // 1. Split-Door Vault (Obsidian -> Warm Paper)
        if (
          splitStageRef.current &&
          splitLeftDoorRef.current &&
          splitRightDoorRef.current &&
          splitSeamRef.current &&
          splitUnderneathRef.current
        ) {
          const splitTl = gsap.timeline({
            scrollTrigger: {
              trigger: splitStageRef.current,
              start: "top top",
              end: "+=88%",
              scrub: 0.72,
              pin: true,
              anticipatePin: 1,
            },
          });

          splitTl
            .fromTo(
              splitSeamRef.current,
              { scaleY: 0, opacity: 0.4 },
              { scaleY: 1, opacity: 1, duration: 0.22, ease: "none" },
              0
            )
            .to(
              splitCenterHudRef.current,
              { opacity: 0, scale: 1.08, duration: 0.18, ease: "none" },
              0.15
            )
            .to(
              splitLeftDoorRef.current,
              { xPercent: -104, duration: 0.65, ease: "power2.inOut" },
              0.24
            )
            .to(
              splitRightDoorRef.current,
              { xPercent: 104, duration: 0.65, ease: "power2.inOut" },
              0.24
            )
            .to(
              splitSeamRef.current,
              { opacity: 0, duration: 0.18, ease: "none" },
              0.35
            )
            .fromTo(
              splitUnderneathRef.current,
              { scale: 0.88, opacity: 0.3 },
              { scale: 1, opacity: 1, duration: 0.58, ease: "power2.out" },
              0.26
            );
        }

        // 2. Pinned Tactile Card-Deck Shuffle Showcase
        if (horizSectionRef.current && horizTrackRef.current) {
          const deck = horizTrackRef.current;
          const cards = Array.from(
            deck.querySelectorAll<HTMLElement>("[data-reel-card]")
          );

          if (cards.length > 0) {
            const totalTransitions = Math.max(1, cards.length - 1);

            const stackPropsForDepth = (depth: number) => {
              const clampedDepth = Math.min(depth, 3);
              const tilt =
                depth === 0
                  ? 0
                  : (depth % 2 === 1 ? 1.8 : -1.8) * Math.min(depth, 2);
              return {
                xPercent: 0,
                yPercent: 0,
                y: clampedDepth * 16,
                scale: 1 - clampedDepth * 0.038,
                rotation: tilt,
                opacity: depth <= 3 ? 1 - depth * 0.14 : 0,
              };
            };

            cards.forEach((card, i) => {
              gsap.set(card, {
                ...stackPropsForDepth(i),
                zIndex: cards.length - i,
                transformOrigin: "center center",
              });
            });

            const deckTl = gsap.timeline({
              scrollTrigger: {
                trigger: horizSectionRef.current,
                start: "top top",
                end: () =>
                  `+=${Math.round(window.innerHeight * 0.72 * totalTransitions)}`,
                scrub: 0.72,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const idx = Math.min(
                    cards.length,
                    Math.max(1, Math.round(self.progress * totalTransitions) + 1)
                  );
                  setReelIndex(idx);

                  if (horizProgressRef.current) {
                    horizProgressRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
                  }
                },
              },
            });

            horizTriggerRef.current = deckTl.scrollTrigger ?? null;

            for (let step = 0; step < cards.length - 1; step++) {
              const dealDirection = step % 2 === 0 ? -1 : 1;

              // Top card lifts and shuffles out in an alternating deal arc
              deckTl.to(
                cards[step],
                {
                  xPercent: dealDirection * 108,
                  yPercent: -16,
                  rotation: dealDirection * 11,
                  scale: 0.92,
                  opacity: 0,
                  duration: 0.9,
                  ease: "power2.inOut",
                },
                step
              );

              // Remaining cards spring smoothly forward in the deck stack
              for (let j = step + 1; j < cards.length; j++) {
                const nextDepth = j - (step + 1);
                deckTl.to(
                  cards[j],
                  {
                    ...stackPropsForDepth(nextDepth),
                    duration: 0.9,
                    ease: "power2.out",
                  },
                  step + 0.06
                );
              }
            }
          }
        }

        // 3. Circular Ink Iris Wipe (Warm Paper -> Obsidian Feature Header)
        if (
          irisSectionRef.current &&
          irisCircleRef.current &&
          irisHaloRef.current &&
          irisTextRef.current
        ) {
          const irisTl = gsap.timeline({
            scrollTrigger: {
              trigger: irisSectionRef.current,
              start: "top top",
              end: "+=88%",
              scrub: 0.72,
              pin: true,
              anticipatePin: 1,
            },
          });

          irisTl
            .fromTo(
              irisCircleRef.current,
              { clipPath: "circle(0% at 50% 50%)" },
              {
                clipPath: "circle(118% at 50% 50%)",
                duration: 0.76,
                ease: "power2.inOut",
              },
              0
            )
            .fromTo(
              irisHaloRef.current,
              { scale: 0.1, opacity: 0.95, rotate: 0 },
              {
                scale: 3.4,
                opacity: 0,
                rotate: 90,
                duration: 0.72,
                ease: "power2.inOut",
              },
              0
            )
            .fromTo(
              irisOrbitRef.current,
              { scale: 0.74, rotate: -22, opacity: 0 },
              {
                scale: 1,
                rotate: 0,
                opacity: 1,
                duration: 0.48,
                ease: "power3.out",
              },
              0.26
            )
            .fromTo(
              irisTextRef.current,
              { y: 40, opacity: 0, scale: 0.93 },
              { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" },
              0.32
            );
        }
      });

      // Scroll-Driven Opposing Kinetic Ribbon
      if (ribbonWrapRef.current && ribbonRow1Ref.current && ribbonRow2Ref.current) {
        gsap.fromTo(
          ribbonRow1Ref.current,
          { xPercent: 6 },
          {
            xPercent: -24,
            ease: "none",
            scrollTrigger: {
              trigger: ribbonWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
        gsap.fromTo(
          ribbonRow2Ref.current,
          { xPercent: -24 },
          {
            xPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ribbonWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }

      // Expressive Staggered Pop-In for Architectural Sections
      gsap.utils.toArray<HTMLElement>("[data-bento-group]").forEach((group) => {
        const tiles = group.querySelectorAll("[data-bento-tile]");
        if (!tiles.length) return;
        gsap.fromTo(
          tiles,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Magnetic Buttons + Subtle Tilt Cards (Fine Pointers)
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const strength = Number(el.dataset.magnetic || 0.16);
          const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - r.left - r.width / 2) * strength);
            yTo((e.clientY - r.top - r.height / 2) * strength);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          pointerCleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-tilt-card]").forEach((el) => {
          const rxTo = gsap.quickTo(el, "rotateX", {
            duration: 0.35,
            ease: "power3.out",
          });
          const ryTo = gsap.quickTo(el, "rotateY", {
            duration: 0.35,
            ease: "power3.out",
          });

          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            rxTo(-ny * 5);
            ryTo(nx * 5);
          };
          const onLeave = () => {
            rxTo(0);
            ryTo(0);
          };
          gsap.set(el, { transformPerspective: 900 });
          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          pointerCleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });
      }
    }, root);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      horizTriggerRef.current = null;
      pointerCleanups.forEach((fn) => fn());
      mm.revert();
      ctx.revert();
      if (rafCallback) gsap.ticker.remove(rafCallback);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [reelProjects.length]);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeCategory, searchQuery, showFullBioEn, showAllProjects, archiveViewMode]);

  const navigateWithShutter = (sectionId: string, label: string) => {
    if (sectionId === "archive") {
      setShowAllProjects(true);
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      target.scrollIntoView({ behavior: "auto" });
      return;
    }

    setShutterLabel(label);

    requestAnimationFrame(() => {
      const tl = gsap.timeline({
        onComplete: () => setShutterLabel(null),
      });

      tl.fromTo(
        shutterTopRef.current,
        { yPercent: -102 },
        { yPercent: 0, duration: 0.24, ease: "power4.inOut" },
        0
      )
        .fromTo(
          shutterBottomRef.current,
          { yPercent: 102 },
          { yPercent: 0, duration: 0.24, ease: "power4.inOut" },
          0
        )
        .fromTo(
          shutterTextRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.16, ease: "power3.out" },
          0.11
        )
        .add(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { immediate: true, offset: -64 });
          } else {
            target.scrollIntoView({ behavior: "auto" });
          }
          ScrollTrigger.refresh();
        }, 0.28)
        .to(
          shutterTextRef.current,
          { opacity: 0, scale: 1.05, duration: 0.14, ease: "power2.in" },
          0.35
        )
        .to(
          shutterTopRef.current,
          { yPercent: -102, duration: 0.3, ease: "power4.inOut" },
          0.38
        )
        .to(
          shutterBottomRef.current,
          { yPercent: 102, duration: 0.3, ease: "power4.inOut" },
          0.38
        );
    });
  };

  const scrollToReelSlide = (nextIdx: number) => {
    const clamped = Math.max(1, Math.min(reelProjects.length, nextIdx));
    const progress =
      reelProjects.length > 1 ? (clamped - 1) / (reelProjects.length - 1) : 0;
    const st = horizTriggerRef.current;

    if (!st) {
      setReelIndex(clamped);
      if (horizProgressRef.current) {
        horizProgressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      return;
    }

    const destY = st.start + progress * (st.end - st.start);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(destY, { duration: 0.65 });
    } else {
      window.scrollTo({ top: destY, behavior: "smooth" });
    }
  };

  const handleDisciplineClick = (category: ProjectCategory) => {
    setActiveCategory(category);
    const gridEl = document.getElementById("archive-grid");
    if (gridEl) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(gridEl, { offset: -96, duration: 0.85 });
      } else {
        gridEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleCategoryTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % CATEGORY_TABS.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + CATEGORY_TABS.length) % CATEGORY_TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = CATEGORY_TABS.length - 1;
    else return;

    e.preventDefault();
    setActiveCategory(CATEGORY_TABS[nextIdx].id);
    const btn = tabRefs.current[nextIdx];
    btn?.focus();
    btn?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE_DATA.email);
    setCopiedEmail(true);
    setMailNotice("Alamat email disalin ke clipboard!");
    setTimeout(() => {
      setCopiedEmail(false);
      setMailNotice("");
    }, 2600);
  };

  const handleSendMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portofolio · ${contactTopic}] ${contactName || "Rekruter / Kolaborator"}`
    );
    const body = encodeURIComponent(
      `Halo Zaskia,\n\nTopik: ${contactTopic}\n\n${contactMsg}\n\nSalam,\n${contactName}`
    );
    setMailNotice("Draft email siap dibuka di aplikasi mail Anda.");
    window.location.href = `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
  };

  const renderAnimatedChars = (text: string, pink = false) =>
    text.split("").map((ch, idx) => (
      <span
        key={`${ch}-${idx}`}
        data-hero-char
        className={`inline-block ${pink ? "text-[#E11D74]" : ""}`}
      >
        {ch === " " ? "\u00A0" : ch}
      </span>
    ));

  return (
    <div ref={rootRef} className="min-h-screen bg-[#09090B] text-white">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
          document.getElementById("main-content")?.scrollIntoView();
        }}
        className="visually-hidden fixed top-4 left-4 z-[120] px-4 py-2.5 bg-[#E11D74] text-white text-xs font-bold shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <SignalPreloader onComplete={handlePreloaderComplete} />
      <EditorialCursor />

      <MobileNavDrawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        items={navItems}
        onNavigate={navigateWithShutter}
        cvUrl={PROFILE_DATA.cvUrl}
      />

      {/* Dual-Panel Navbar Shutter Overlay */}
      {shutterLabel && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[95] pointer-events-none overflow-hidden"
        >
          <div
            ref={shutterTopRef}
            className="absolute top-0 inset-x-0 h-1/2 bg-[#09090B] border-b-2 border-[#E11D74]"
          />
          <div
            ref={shutterBottomRef}
            className="absolute bottom-0 inset-x-0 h-1/2 bg-[#09090B] border-t-2 border-[#E11D74]"
          />
          <div
            ref={shutterTextRef}
            className="absolute inset-0 flex items-center justify-center z-10"
          >
            <span className="font-display font-extrabold text-5xl sm:text-8xl tracking-[-0.04em] text-white uppercase text-center px-6">
              {shutterLabel}
            </span>
          </div>
        </div>
      )}

      {/* Top Scroll Progress Indicator (Native CSS Scroll-Driven Animation + GSAP fallback) */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 left-0 right-0 h-[3px] bg-[#E11D74] z-50 pointer-events-none"
      />

      <div className="progressive-top-blur" aria-hidden="true">
        <div />
        <div />
      </div>

      {/* =====================================================================
          SPATIAL ARCHITECTURAL TOP HEADER
      ===================================================================== */}
      <header className="fixed top-0 inset-x-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateWithShutter("top", "Zaskia");
            }}
            className="px-4 py-2.5 bg-[#09090B] border border-white/15 font-display font-bold text-base tracking-tight text-white hover:border-[#E11D74] transition-colors"
          >
            zaskia<span className="text-[#E11D74]">.</span>
          </a>

          <nav
            aria-label="Utama"
            className="hidden md:flex items-center gap-1 text-sm font-medium text-zinc-200 bg-[#09090B] p-1.5 border border-white/15"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithShutter(item.id, item.title);
                }}
                className="px-3.5 py-1.5 hover:bg-white/10 hover:text-[#F472B6] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE_DATA.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic="0.16"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-[#F5F2EB] text-[#09090B] hover:bg-[#E11D74] hover:text-white text-sm font-bold transition-colors"
            >
              <span>Unduh CV</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Buka menu navigasi"
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#09090B] border border-white/15 text-white hover:border-[#E11D74] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* ===================================================================
            HERO — ARCHITECTURAL EDITORIAL POSTER + SWISS TELEMETRY STRIP
        =================================================================== */}
        <section
          id="top"
          className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-0 overflow-hidden bg-drafting-dark"
        >
          <SignalWaveCanvas
            className="absolute inset-0 w-full h-full z-0 opacity-80"
            intensity={1.15}
          />

          <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 w-full my-auto py-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* LEFT 7 COLS: Open Editorial Grid Frame */}
              <div
                data-hero-box
                className="lg:col-span-7 border border-white/15 bg-[#09090B]/95 frame-brackets-dark flex flex-col justify-between relative"
              >
                {/* Monumental Subtle Watermark Background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none overflow-hidden absolute inset-0"
                >
                  <span className="font-display font-extrabold text-[8rem] sm:text-[11rem] tracking-[-0.06em] text-white/[0.025] leading-none uppercase absolute -right-4 bottom-16">
                    FOLIO
                  </span>
                </div>

                {/* Core Typographic Poster Headline */}
                <div className="p-6 sm:p-9 space-y-5 relative z-10 my-auto">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-serif italic text-3xl sm:text-4xl text-[#F472B6] leading-none">
                      Hello, I&apos;m
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      TELECOM · CYBER · AI · CLOUD · IOT
                    </span>
                  </div>

                  <h1
                    aria-label="Zaskia Az Zahra"
                    className="font-display font-extrabold text-[clamp(3.15rem,7.2vw,6.2rem)] tracking-[-0.045em] leading-[0.87] text-white uppercase"
                  >
                    <span className="block overflow-hidden" aria-hidden="true">
                      {renderAnimatedChars("ZASKIA")}
                    </span>
                    <span
                      className="block overflow-hidden sm:pl-10"
                      aria-hidden="true"
                    >
                      {renderAnimatedChars("AZ ZAHRA")}
                      {renderAnimatedChars(".", true)}
                    </span>
                  </h1>

                  <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                    Merancang arsitektur{" "}
                    <span className="text-white font-semibold underline decoration-[#E11D74] decoration-2 underline-offset-4">
                      SDN OpenFlow
                    </span>{" "}
                    dan pertahanan{" "}
                    <span className="text-white font-semibold underline decoration-[#E11D74] decoration-2 underline-offset-4">
                      Cybersecurity
                    </span>
                    , membangun riset{" "}
                    <span className="text-white font-semibold underline decoration-white/45 decoration-2 underline-offset-4">
                      Intelligent Surveillance
                    </span>
                    , infrastruktur{" "}
                    <span className="text-white font-semibold underline decoration-white/45 decoration-2 underline-offset-4">
                      Cloud, Fiber &amp; IoT
                    </span>
                    , serta{" "}
                    <span className="font-serif italic text-lg text-[#F472B6]">
                      visual design
                    </span>
                    .
                  </p>

                  {/* Numbered Editorial Domain Strip (Zero decorative status dots) */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {FOCUS_DOMAINS.map((item) => (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/15 bg-white/[0.03] text-xs font-mono text-zinc-200"
                      >
                        <span className="text-[#F472B6] font-bold">
                          {item.code}
                        </span>
                        <span className="text-white/25" aria-hidden="true">
                          /
                        </span>
                        <span>{item.label}</span>
                      </span>
                    ))}
                  </div>

                  {/* Primary Action Strip + Cat Companion */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        data-magnetic="0.18"
                        onClick={() =>
                          navigateWithShutter("selected-work", "Karya Pilihan")
                        }
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E11D74] hover:bg-[#F5F2EB] text-white hover:text-[#09090B] text-sm font-bold transition-colors"
                      >
                        <span>Lihat Karya Pilihan</span>
                        <ArrowDownRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        data-magnetic="0.14"
                        onClick={() =>
                          navigateWithShutter("archive", `${totalProjects} Proyek`)
                        }
                        className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/[0.04] hover:bg-white/[0.1] border border-white/20 text-sm font-semibold text-white transition-colors"
                      >
                        <span>Arsip {totalProjects} Proyek</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F472B6]" />
                      </button>
                    </div>

                    {/* Tuxedo Cat cleanly resting on action row right */}
                    <div className="hidden sm:block">
                      <CatCompanion
                        src="/cats/cat-tuxedo.png"
                        name="Tuxedo Hitam Putih"
                        messages={[
                          "meow~ halo!",
                          "elus aku lagi~",
                          "zaskia keren kan?",
                          "purr~ ♥",
                        ]}
                        sizeClass="w-20 h-20"
                        bubbleSide="left"
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Swiss Engineered Telemetry Table (Not 4 Generic Rounded Cards!) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 relative z-10">
                  <div className="p-4 sm:p-5 bg-[#F5F2EB] text-[#09090B]">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      01 // WORKS
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-none tabular-nums mt-1.5">
                      {statCounts.projects}
                      <span className="text-[#E11D74]">+</span>
                    </div>
                    <div className="text-xs font-bold text-zinc-700 mt-1">
                      Proyek Teknis
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 bg-[#09090B] text-white">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F472B6]">
                      02 // ACADEMIC
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-none tabular-nums mt-1.5 text-[#F472B6]">
                      {statCounts.gpa}
                    </div>
                    <div className="text-xs font-semibold text-zinc-300 mt-1">
                      IPK / 4.00
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 bg-[#FCE7F3] text-[#09090B]">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D174D]">
                      03 // ENGLISH
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-none tabular-nums mt-1.5">
                      {statCounts.ptesol}
                    </div>
                    <div className="text-xs font-bold text-[#9D174D] mt-1">
                      PTESOL · CEFR B2
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 bg-[#111115] text-white">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                      04 // RESEARCH
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-none tabular-nums mt-1.5">
                      {String(statCounts.pubs).padStart(2, "0")}
                    </div>
                    <div className="text-xs font-semibold text-zinc-300 mt-1">
                      Publikasi &amp; Riset
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT 5 COLS: Warm Paper Museum Portrait Frame + Real Multi-Pose Switcher */}
              <div className="lg:col-span-5" data-hero-box data-tilt-card>
                <RevealHoverPortrait
                  src="/photos/zaskia-hero.jpg"
                  alt="Zaskia Az Zahra — Foto formal jas almamater UPI"
                  aspectClass="aspect-[3/4]"
                  priority
                  cursorLabel="WARNA"
                  roundedClass="rounded-none"
                  poses={[
                    {
                      id: "formal",
                      label: "Jas UPI",
                      src: "/photos/zaskia-hero.jpg",
                      alt: "Zaskia Az Zahra memakai jas almamater merah UPI",
                    },
                    {
                      id: "camera",
                      label: "PDH & Kamera",
                      src: "/photos/zaskia-camera.jpg",
                      alt: "Zaskia Az Zahra memakai PDH HMST dan kamera Canon EOS",
                    },
                    {
                      id: "field",
                      label: "Dokumentasi",
                      src: "/photos/zaskia-field.jpg",
                      alt: "Zaskia Az Zahra mendokumentasikan kegiatan pengabdian",
                    },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* LIVE EDITORIAL TICKER */}
          <div className="relative z-10 mt-6 bg-[#F5F2EB] text-[#09090B] border-y border-[#09090B]/20 py-3">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setTickerPaused((p) => !p)}
                aria-label={
                  tickerPaused ? "Putar marquee teknologi" : "Jeda marquee teknologi"
                }
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 bg-[#09090B] text-white hover:bg-[#E11D74] text-xs font-mono font-bold transition-colors"
              >
                {tickerPaused ? (
                  <>
                    <Play className="w-3 h-3" />
                    <span>PLAY</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>PAUSE</span>
                  </>
                )}
              </button>

              <div className="overflow-hidden flex-1">
                <div
                  className="ticker-track flex items-center gap-8 whitespace-nowrap"
                  data-paused={tickerPaused ? "true" : "false"}
                >
                  {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                    <span
                      key={`${item}-${i}`}
                      className="inline-flex items-center gap-6 font-display font-extrabold text-lg sm:text-xl tracking-tight"
                    >
                      <span>{item}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[#E11D74] text-base font-bold"
                      >
                        /
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            TRANSITION 01 — SPLIT-DOOR VAULT (Dark -> Warm Paper #F5F2EB!)
        =================================================================== */}
        <section
          ref={splitStageRef}
          aria-label="Transisi Pintu Terbuka Menuju Karya Pilihan"
          className="relative min-h-[45vh] lg:h-screen w-full overflow-hidden bg-drafting-paper text-[#09090B]"
        >
          <div
            ref={splitUnderneathRef}
            className="gpu-layer relative lg:absolute lg:inset-0 z-0 flex flex-col items-center justify-center px-6 py-20 lg:py-0 text-center bg-drafting-paper"
          >
            <span className="font-serif italic text-3xl sm:text-4xl text-[#E11D74] mb-2">
              Selected Engineering Works
            </span>
            <h2 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[6.5rem] tracking-[-0.045em] leading-[0.88] text-[#09090B] uppercase">
              Karya Pilihan<span className="text-[#E11D74]">.</span>
            </h2>
            <div className="mt-7 px-5 py-2.5 bg-[#09090B] text-[#F5F2EB] text-xs font-mono font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2">
              <span>
                {reelProjects.length} Unggulan · {totalProjects} Total Works
              </span>
              <ArrowDownRight className="w-4 h-4 text-[#F472B6]" />
            </div>
          </div>

          <div
            ref={splitLeftDoorRef}
            aria-hidden="true"
            className="gpu-layer hidden lg:flex absolute top-0 left-0 w-1/2 h-full bg-[#09090B] z-10 border-r border-white/10 items-center justify-end pr-10"
          >
            <span className="font-display font-extrabold text-[clamp(4rem,8vw,8.5rem)] tracking-[-0.05em] text-white uppercase select-none">
              ZASKIA
            </span>
          </div>

          <div
            ref={splitRightDoorRef}
            aria-hidden="true"
            className="gpu-layer hidden lg:flex absolute top-0 right-0 w-1/2 h-full bg-[#09090B] z-10 border-l border-white/10 items-center justify-start pl-10"
          >
            <span className="font-display font-extrabold text-[clamp(4rem,8vw,8.5rem)] tracking-[-0.05em] text-[#E11D74] uppercase select-none">
              WORKS
            </span>
          </div>

          <div
            ref={splitSeamRef}
            aria-hidden="true"
            style={{ transformOrigin: "center center" }}
            className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3px] bg-[#E11D74] z-20 pointer-events-none"
          />

          <div
            ref={splitCenterHudRef}
            aria-hidden="true"
            className="hidden lg:flex absolute inset-x-0 bottom-14 z-20 justify-center pointer-events-none"
          >
            <span className="px-4 py-2 bg-[#09090B] border border-[#E11D74] text-xs font-mono font-semibold text-[#F472B6]">
              GULIR KE BAWAH UNTUK MEMBUKA ↓
            </span>
          </div>
        </section>

        {/* ===================================================================
            TRANSITION 02 — TACTILE CARD-DECK SHUFFLE SHOWCASE
        =================================================================== */}
        <section
          id="selected-work"
          ref={horizSectionRef}
          className="relative bg-drafting-paper text-[#09090B] lg:h-screen lg:flex lg:flex-col lg:justify-between overflow-hidden py-16 lg:py-0"
        >
          <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 lg:pt-24 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-serif italic text-xl sm:text-2xl text-[#E11D74]">
                Selected Plates · 2025/2026
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.04em] text-[#09090B] uppercase leading-none mt-1">
                Proyek Unggulan<span className="text-[#E11D74]">.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-fit">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollToReelSlide(reelIndex - 1)}
                  disabled={reelIndex <= 1}
                  aria-label="Kartu proyek unggulan sebelumnya"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-white border border-black/15 text-[#09090B] hover:bg-[#E11D74] hover:text-white disabled:opacity-35 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToReelSlide(reelIndex + 1)}
                  disabled={reelIndex >= reelProjects.length}
                  aria-label="Kartu proyek unggulan berikutnya"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-white border border-black/15 text-[#09090B] hover:bg-[#E11D74] hover:text-white disabled:opacity-35 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <span className="min-h-[44px] inline-flex items-center px-4 bg-[#09090B] text-[#F5F2EB] font-display font-extrabold text-xl sm:text-2xl tabular-nums">
                0{reelIndex}
                <span className="text-[#F472B6]">/0{reelProjects.length}</span>
              </span>
            </div>
          </div>

          {/* Centered Tactile Stacked Deck Stage */}
          <div className="mt-8 lg:mt-0 lg:flex-1 flex items-center justify-center px-4 sm:px-8 lg:px-12">
            <div
              ref={horizTrackRef}
              className="relative w-full max-w-[1040px] h-[540px] sm:h-[560px] lg:h-[440px]"
            >
              {reelProjects.map((cs, idx) => {
                const catStyle = CATEGORY_ACCENTS[cs.category];
                const isActiveCard = idx === reelIndex - 1;

                return (
                  <article
                    key={cs.id}
                    data-reel-card
                    aria-hidden={!isActiveCard}
                    className={`editorial-project-card deck-card gpu-layer w-full bg-white border border-[#09090B]/20 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_6px_12px_-4px_rgba(0,0,0,0.08),0px_24px_32px_-12px_rgba(0,0,0,0.12)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden group ${
                      isActiveCard ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    <div
                      data-cursor-label="DETAIL"
                      className="lg:col-span-7 relative h-[225px] sm:h-[255px] lg:h-[440px] bg-[#09090B] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#09090B]/10"
                    >
                      <img
                        src={cs.image}
                        alt={cs.title}
                        className="block w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 bg-[#09090B]/90 text-[#F5F2EB] text-xs font-mono font-bold">
                        CARD 0{idx + 1} · {cs.year}
                      </span>
                    </div>

                    <div className="lg:col-span-5 bg-white p-5 sm:p-7 flex flex-col justify-between gap-4 overflow-hidden">
                      <div className="space-y-3.5">
                        <span
                          className={`inline-flex items-center gap-2 px-2.5 py-1 text-xs font-bold ${catStyle.badge}`}
                        >
                          {cs.categoryLabel}
                        </span>

                        <h3 className="font-display font-extrabold text-lg sm:text-2xl tracking-[-0.02em] text-[#09090B] leading-snug line-clamp-3">
                          <button
                            type="button"
                            tabIndex={isActiveCard ? 0 : -1}
                            onClick={() => setSelectedProject(cs)}
                            className="editorial-card-trigger text-left hover:text-[#E11D74] transition-colors"
                          >
                            {cs.title}
                          </button>
                        </h3>

                        <div className="grid grid-cols-2 border-y border-black/10 divide-x divide-black/10">
                          {cs.metrics.slice(0, 2).map((m) => (
                            <div key={m.label} className="py-2.5 px-3 first:pl-0">
                              <div className="text-[11px] font-mono text-zinc-500 truncate">
                                {m.label}
                              </div>
                              <div className="font-display font-extrabold text-sm sm:text-base text-[#09090B] mt-0.5 truncate">
                                {m.value}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {cs.techStack.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 bg-[#F5F2EB] text-zinc-800 text-[11px] font-mono font-semibold"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="w-full inline-flex items-center justify-between px-4 py-3 bg-[#09090B] text-white group-hover:bg-[#E11D74] text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>Lihat Detail Proyek</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Deck Index Selector + Progress Track */}
          <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-10 lg:pt-0 pb-4 lg:pb-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {reelProjects.map((cs, i) => {
                  const active = reelIndex === i + 1;
                  return (
                    <button
                      key={cs.id}
                      type="button"
                      onClick={() => scrollToReelSlide(i + 1)}
                      aria-label={`Pilih kartu 0${i + 1}: ${cs.title}`}
                      aria-current={active ? "true" : undefined}
                      className={`min-h-[38px] px-3 text-xs font-mono font-bold border transition-colors ${
                        active
                          ? "bg-[#09090B] text-white border-[#09090B]"
                          : "bg-white text-zinc-600 border-[#09090B]/15 hover:border-[#E11D74] hover:text-[#09090B]"
                      }`}
                    >
                      0{i + 1}
                    </button>
                  );
                })}
              </div>
              <span className="hidden sm:inline text-xs font-mono text-zinc-500">
                GULIR ATAU PILIH NOMOR KARTU
              </span>
            </div>

            <div className="h-[3px] w-full bg-[#09090B]/15 overflow-hidden">
              <div
                ref={horizProgressRef}
                style={{ transformOrigin: "left center", transform: "scaleX(0)" }}
                className="h-full w-full bg-[#E11D74]"
              />
            </div>
          </div>
        </section>

        {/* ===================================================================
            TRANSITION 03 — CIRCULAR INK IRIS WIPE -> FEATURE ARTICLE SPREAD
        =================================================================== */}
        <section
          ref={irisSectionRef}
          aria-label="Transisi Iris Menuju Tentang Aku"
          className="relative min-h-[40vh] lg:h-screen w-full overflow-hidden bg-drafting-paper text-[#09090B]"
        >
          <div className="hidden lg:flex absolute inset-0 items-center justify-center text-center px-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              CONTINUE TO BIOGRAPHY ↓
            </span>
          </div>

          <div
            ref={irisHaloRef}
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36vw] h-[36vw] rounded-full border-[3px] border-dashed border-[#E11D74] pointer-events-none z-20"
          />

          <div
            ref={irisCircleRef}
            className="gpu-layer relative lg:absolute lg:inset-0 bg-[#09090B] text-white flex items-center justify-center px-6 py-20 lg:py-0 z-10"
          >
            <div
              ref={irisOrbitRef}
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0"
            >
              <span className="absolute top-[22%] left-[18%] px-4 py-2 bg-[#E11D74] text-white text-xs font-mono font-bold">
                IPK 3.72 · PTESOL 550
              </span>
              <span className="absolute top-[26%] right-[18%] px-4 py-2 bg-[#F5F2EB] text-[#09090B] text-xs font-mono font-bold">
                Cybersecurity &amp; OpenFlow SDN
              </span>
              <span className="absolute bottom-[24%] left-[22%] px-4 py-2 bg-[#111115] border border-white/25 text-white text-xs font-mono font-bold">
                Sistem Telekomunikasi UPI
              </span>
              <span className="absolute bottom-[22%] right-[22%] px-4 py-2 bg-[#111115] border border-[#E11D74] text-[#F472B6] text-xs font-mono font-bold">
                {totalProjects} Proyek · {totalPubs} Publikasi &amp; Riset
              </span>
            </div>

            <div ref={irisTextRef} className="text-center max-w-4xl space-y-3">
              <div className="font-serif italic text-3xl sm:text-5xl text-[#F472B6]">
                Editorial Profile
              </div>
              <h2 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-[-0.045em] leading-[0.88] text-white uppercase">
                Tentang Aku<span className="text-[#E11D74]">.</span>
              </h2>
            </div>
          </div>
        </section>

        {/* ===================================================================
            TENTANG AKU — EDITORIAL MANIFESTO BAND + WARM PAPER FEATURE SPREAD
        =================================================================== */}
        <section id="biography" className="bg-[#09090B] text-white">
          {/* Dark Top Manifesto Pull-Quote */}
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-18 border-b border-white/15">
            <ScrollWordReveal
              text="Menjembatani keandalan infrastruktur telekomunikasi, ketahanan keamanan siber, kecerdasan IoT & komputasi awan dengan komunikasi visual yang komunikatif."
              accentWords={[
                "telekomunikasi",
                "siber",
                "IoT",
                "komputasi",
                "visual",
              ]}
              className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.025em] leading-snug text-white max-w-5xl"
            />
          </div>

          {/* Warm Alabaster Paper Editorial Magazine Spread */}
          <div className="bg-drafting-paper text-[#09090B] py-16 lg:py-24 border-b border-[#09090B]/15">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
              <div
                data-bento-group
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
              >
                {/* Photo 2 Card */}
                <div className="lg:col-span-4" data-bento-tile data-tilt-card>
                  <RevealHoverPortrait
                    src="/photos/zaskia-about.jpg"
                    alt="Zaskia Az Zahra — Foto studio candid jas almamater UPI"
                    caption="Hover untuk warna asli"
                    aspectClass="aspect-[3/4]"
                    cursorLabel="WARNA"
                    roundedClass="rounded-none"
                  />
                </div>

                {/* Feature Column Right */}
                <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                  {/* Profile Ledger Block */}
                  <div
                    data-bento-tile
                    className="relative bg-white border border-[#09090B]/15 frame-brackets-light p-6 sm:p-8 space-y-5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]"
                  >
                    {/* Orange Cat tucked cleanly on top-right edge */}
                    <div className="hidden sm:block absolute -top-14 right-6 z-20">
                      <CatCompanion
                        src="/cats/cat-orange.png"
                        name="Oren Gembul"
                        messages={[
                          "purr~ santai dulu",
                          `${totalProjects} proyek lho!`,
                          "minta whiskas~",
                          "zzz... ♥",
                        ]}
                        sizeClass="w-24 h-24"
                        bubbleSide="top"
                      />
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/10 pb-4">
                      <div>
                        <span className="font-serif italic text-2xl text-[#E11D74]">
                          Who Am I
                        </span>
                        <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#09090B]">
                          Zaskia Az Zahra<span className="text-[#E11D74]">.</span>
                        </h2>
                      </div>
                      <span className="px-3 py-1 bg-[#09090B] text-[#F5F2EB] text-xs font-mono font-bold">
                        NIM 2404828 · UPI 2024
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 border border-black/10 divide-y sm:divide-y-0 sm:divide-x divide-black/10 bg-[#FAF9F6]">
                      {[
                        { k: "Fokus Utama", v: "Cybersecurity & SDN", c: "text-[#E11D74]" },
                        { k: "Cloud & IoT", v: "GCP · Proxmox · ESP32", c: "text-[#2563EB]" },
                        { k: "English & Kreatif", v: "PTESOL 550 · SocMed", c: "text-[#059669]" },
                      ].map((item) => (
                        <div key={item.k} className="p-4">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                            {item.k}
                          </div>
                          <div className={`text-sm font-bold mt-1 ${item.c}`}>
                            {item.v}
                          </div>
                        </div>
                      ))}
                    </div>

                    {showFullBioEn && (
                      <div className="p-4 bg-[#F5F2EB] border-l-2 border-[#E11D74] text-xs sm:text-sm text-zinc-800 leading-relaxed">
                        {PROFILE_DATA.linkedinSummaryEn}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-2">
                        {PROFILE_DATA.languages.map((l) => (
                          <span
                            key={l.lang}
                            className="px-3 py-1 bg-[#EAE5DC] text-xs font-mono font-semibold text-[#09090B]"
                          >
                            {l.lang}: {l.level}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowFullBioEn((v) => !v)}
                        aria-expanded={showFullBioEn}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#E11D74] hover:text-[#09090B] transition-colors"
                      >
                        <span>
                          {showFullBioEn
                            ? "Tutup Bio LinkedIn"
                            : "Bio LinkedIn (EN)"}
                        </span>
                        {showFullBioEn ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Asymmetric Two-Column Row: AWARD (ONLY HERE!) + EDUCATION LEDGER */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                    {/* Dedicated Award Block — Signal Crimson + Deep Neutral Elevation */}
                    <div
                      data-bento-tile
                      data-tilt-card
                      className="sm:col-span-5 bg-[#E11D74] text-white p-6 flex flex-col justify-between gap-4 border border-black/10 shadow-[0_2.8px_2.2px_rgba(0,0,0,0.034),0_6.7px_5.3px_rgba(0,0,0,0.048),0_12.5px_10px_rgba(0,0,0,0.06),0_22.3px_17.9px_rgba(0,0,0,0.072),0_41.8px_33.4px_rgba(0,0,0,0.086),0_100px_80px_rgba(0,0,0,0.12)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-10 h-10 bg-black/20 flex items-center justify-center">
                          <Award className="w-5 h-5 text-white" />
                        </span>
                        <span className="px-2.5 py-1 bg-white text-[#09090B] text-xs font-mono font-bold">
                          AWARD · 2025–2026
                        </span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-display font-extrabold text-xl sm:text-2xl leading-snug">
                          Staf Terbaik Triwulan 2 &amp; 3 BL HMST
                        </h3>
                        <p className="text-xs font-semibold text-pink-100">
                          Kabinet Gema Sinergi · HMST UPI
                        </p>
                      </div>
                    </div>

                    {/* Crisp Education Ledger Table */}
                    <div
                      data-bento-tile
                      className="sm:col-span-7 bg-white border border-[#09090B]/15 p-5 sm:p-6 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                        <span className="inline-flex items-center gap-2 font-display font-bold text-lg text-[#09090B]">
                          <GraduationCap className="w-5 h-5 text-[#2563EB]" />
                          Pendidikan
                        </span>
                        <span className="font-mono text-xs font-bold text-[#E11D74]">
                          IPK 3.72 / 4.00
                        </span>
                      </div>

                      <div className="divide-y divide-black/10">
                        {PROFILE_DATA.education.map((edu, idx) => (
                          <div
                            key={edu.institution}
                            className="py-2 flex items-center justify-between gap-3 text-xs"
                          >
                            <span
                              className={`truncate ${
                                idx === 0
                                  ? "font-extrabold text-[#09090B]"
                                  : "font-medium text-zinc-700"
                              }`}
                            >
                              {edu.institution}
                            </span>
                            <span
                              className={`font-mono font-bold shrink-0 ${
                                idx === 0 ? "text-[#2563EB]" : "text-zinc-500"
                              }`}
                            >
                              {idx === 0 ? "2024–Skrg" : edu.period.slice(-4)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ROW 2: HMST Experience Contrast + 5-Step Architectural Process Ledger */}
              <div
                data-bento-group
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div
                  data-bento-tile
                  className="lg:col-span-6 bg-white border border-[#09090B]/15 p-6 space-y-4"
                >
                  <h3 className="inline-flex items-center gap-2 font-display font-bold text-xl text-[#09090B]">
                    <Briefcase className="w-5 h-5 text-[#E11D74]" />
                    Organisasi · HMST UPI
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PROFILE_DATA.experiences.map((exp, idx) => (
                      <div
                        key={exp.period}
                        className={`p-4 space-y-2 border ${
                          idx === 0
                            ? "bg-[#09090B] text-[#F5F2EB] border-[#09090B]"
                            : "bg-[#EAE5DC] text-[#09090B] border-black/10"
                        }`}
                      >
                        <span
                          className={`inline-block px-2 py-0.5 text-[11px] font-mono font-bold ${
                            idx === 0
                              ? "bg-[#E11D74] text-white"
                              : "bg-[#09090B] text-white"
                          }`}
                        >
                          {exp.period.split("(")[0].trim()}
                        </span>
                        <h4 className="font-display font-bold text-base leading-snug">
                          {exp.role}
                        </h4>
                        <div
                          className={`text-xs font-mono ${
                            idx === 0 ? "text-zinc-300" : "text-zinc-700"
                          }`}
                        >
                          {idx === 0
                            ? "8 Agenda Strategis · 100+ Aset"
                            : "100+ Inventaris · SocMed"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architectural 5-Step Process Ledger */}
                <div
                  data-bento-tile
                  className="lg:col-span-6 bg-[#09090B] text-white p-6 space-y-5 border border-[#09090B]"
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F472B6]">
                      Engineering Workflow
                    </span>
                    <span className="font-serif italic text-lg text-zinc-300">
                      5 Phases
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                    {PROFILE_DATA.workProcess.map((wp) => (
                      <div
                        key={wp.step}
                        className="p-3 hover:bg-[#E11D74] transition-colors group"
                      >
                        <div className="font-mono font-bold text-xs text-[#F472B6] group-hover:text-white">
                          {wp.step}
                        </div>
                        <div className="text-xs font-bold text-white leading-tight mt-1.5">
                          {wp.title}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {PROFILE_DATA.linkedinTopSkills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2.5 py-1 bg-white/10 hover:bg-[#F5F2EB] hover:text-[#09090B] text-[11px] font-mono font-semibold transition-colors cursor-default"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SCROLL-DRIVEN OPPOSING GIANT KINETIC RIBBON
        =================================================================== */}
        <div
          ref={ribbonWrapRef}
          aria-hidden="true"
          className="bg-[#09090B] border-b border-white/15 py-10 overflow-hidden select-none space-y-2"
        >
          <div
            ref={ribbonRow1Ref}
            className="font-display font-extrabold uppercase whitespace-nowrap flex items-center gap-8 text-[clamp(2.4rem,5.5vw,5rem)] tracking-[-0.04em] leading-none text-white"
          >
            <span>Cybersecurity</span>
            <span className="text-[#E11D74]">/</span>
            <span>OpenFlow SDN</span>
            <span className="text-zinc-500">/</span>
            <span>AI Surveillance</span>
            <span className="text-[#E11D74]">/</span>
            <span>Google Cloud</span>
            <span className="text-zinc-500">/</span>
            <span>Fiber Optik OTB</span>
          </div>

          <div
            ref={ribbonRow2Ref}
            className="font-display font-extrabold uppercase whitespace-nowrap flex items-center gap-8 text-[clamp(2.4rem,5.5vw,5rem)] tracking-[-0.04em] leading-none text-zinc-600"
          >
            <span className="text-[#F472B6]">Proxmox VE</span>
            <span>/</span>
            <span>Internet of Things</span>
            <span>/</span>
            <span className="text-[#F5F2EB]">Computer Vision</span>
            <span>/</span>
            <span>Desain Visual</span>
            <span>/</span>
            <span className="text-[#F472B6]">Proxmox VE</span>
          </div>
        </div>

        {/* ===================================================================
            ONGOING RESEARCH SPOTLIGHT — ASYMMETRICAL EDITORIAL FEATURE
        =================================================================== */}
        {ongoingResearchProject && (
          <section
            id="ongoing-research"
            aria-labelledby="ongoing-research-heading"
            className="bg-drafting-dark text-white py-20 lg:py-24 border-b border-white/15"
          >
            <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-6">
                <div>
                  <span className="font-serif italic text-2xl text-[#F472B6]">
                    Active Research · 2026
                  </span>
                  <h2
                    id="ongoing-research-heading"
                    className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-white uppercase mt-1"
                  >
                    Riset yang Sedang Dijalani
                    <span className="text-[#E11D74]">.</span>
                  </h2>
                </div>
                <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#111115] border border-white/20 text-xs font-mono font-bold text-[#F5F2EB] w-fit">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#E11D74]"
                  />
                  STATUS: ONGOING RESEARCH · COMPUTER VISION
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* LEFT 7 COLS: Surveillance Pipeline Visual Plate */}
                <div className="lg:col-span-7 bg-[#111115] border border-white/15 p-3 sm:p-4 frame-brackets-dark flex flex-col justify-between gap-3">
                  <div className="relative aspect-[16/10] bg-[#09090B] overflow-hidden border border-white/10">
                    <img
                      src={ongoingResearchProject.image}
                      alt={ongoingResearchProject.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-mono text-zinc-400">
                    <span>FIG 01 // PIPELINE DETEKSI OBJEK TERTINGGAL</span>
                    <span className="text-[#F472B6]">
                      AREA: KORIDOR, PERPUSTAKAAN &amp; RUANG KELAS
                    </span>
                  </div>
                </div>

                {/* RIGHT 5 COLS: Warm Paper Editorial Specification Plate */}
                <div className="lg:col-span-5 bg-[#F5F2EB] text-[#09090B] border border-white/20 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold">
                      <span className="px-2.5 py-1 bg-[#09090B] text-white">
                        RISET AKTIF · 2026
                      </span>
                      <span className="text-[#9D174D]">
                        SMART CAMPUS SECURITY
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.025em] leading-tight text-[#09090B]">
                      {ongoingResearchProject.title}
                    </h3>

                    <p className="text-sm text-zinc-700 leading-relaxed">
                      {ongoingResearchProject.summary}
                    </p>

                    <div className="grid grid-cols-2 border-y border-[#09090B]/15 divide-x divide-[#09090B]/15">
                      {ongoingResearchProject.metrics.slice(0, 2).map((m) => (
                        <div key={m.label} className="py-3 px-3 first:pl-0">
                          <div className="text-[11px] font-mono uppercase text-zinc-500">
                            {m.label}
                          </div>
                          <div className="font-display font-bold text-sm sm:text-base text-[#09090B] mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {ongoingResearchProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-white border border-[#09090B]/15 text-zinc-800 text-[11px] font-mono font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(ongoingResearchProject)}
                    className="w-full min-h-[44px] inline-flex items-center justify-between px-5 py-3.5 bg-[#09090B] text-white hover:bg-[#E11D74] text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Lihat Detail Riset</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===================================================================
            ARSIP 28 PROYEK — GALLERY GRID OR COMPACT INDEX LEDGER
        =================================================================== */}
        <section
          id="archive"
          className="deferred-section bg-white text-[#09090B] py-20 lg:py-24 border-b border-zinc-200"
        >
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
            {/* Domain Switcher Strip + Live Image Preview Plate */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 border border-zinc-900/15 divide-x divide-y divide-zinc-900/10 bg-[#FAF9F6]">
                {CATEGORY_TABS.map((disc) => {
                  const isCurrent = activeCategory === disc.id;
                  return (
                    <button
                      key={disc.id}
                      type="button"
                      onMouseEnter={() =>
                        setHoveredDisciplineImg(disc.previewImage)
                      }
                      onFocus={() => setHoveredDisciplineImg(disc.previewImage)}
                      onClick={() => handleDisciplineClick(disc.id)}
                      className={`p-4 sm:p-5 text-left transition-colors flex flex-col justify-between gap-3 ${
                        isCurrent
                          ? "bg-[#09090B] text-white"
                          : "bg-transparent text-[#09090B] hover:bg-[#F5F2EB]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold">
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 rounded-full ${disc.dotClass}`}
                          />
                          {String(disc.count).padStart(2, "0")}
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 ${
                            isCurrent ? "text-[#F472B6]" : "text-zinc-400"
                          }`}
                        />
                      </div>
                      <div>
                        <div className="font-display font-bold text-base sm:text-lg leading-tight">
                          {disc.disciplineTitle}
                        </div>
                        <div
                          className={`text-xs font-mono mt-0.5 ${
                            isCurrent ? "text-zinc-300" : "text-zinc-500"
                          }`}
                        >
                          {disc.shortTag}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:block lg:col-span-3">
                <div className="h-full min-h-[210px] bg-[#09090B] p-2.5 flex flex-col border border-black/20 frame-brackets-dark">
                  <div className="relative flex-1 overflow-hidden bg-black">
                    <img
                      src={
                        hoveredDisciplineImg || "/projects/sdn-mesh16-cisco.png"
                      }
                      alt="Pratinjau bidang proyek"
                      loading="lazy"
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Archive Grid & Controls */}
            <div id="archive-grid" className="space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <span className="font-serif italic text-2xl text-[#E11D74]">
                    Complete Technical Index
                  </span>
                  <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#09090B] uppercase">
                    Semua Proyek ({filteredProjects.length})
                    <span className="text-[#E11D74]">.</span>
                  </h2>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
                  {/* View Mode Switcher: Visual Grid vs Compact Index */}
                  <div
                    role="group"
                    aria-label="Pilih mode tampilan daftar proyek"
                    className="inline-flex border border-black/15 bg-[#F5F2EB] p-1 shrink-0 w-fit"
                  >
                    <button
                      type="button"
                      onClick={() => setArchiveViewMode("grid")}
                      aria-pressed={archiveViewMode === "grid"}
                      className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-bold transition-colors ${
                        archiveViewMode === "grid"
                          ? "bg-[#09090B] text-white"
                          : "text-zinc-700 hover:text-[#09090B]"
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Grid</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setArchiveViewMode("index")}
                      aria-pressed={archiveViewMode === "index"}
                      className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-bold transition-colors ${
                        archiveViewMode === "index"
                          ? "bg-[#E11D74] text-white"
                          : "text-zinc-700 hover:text-[#09090B]"
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>Indeks</span>
                    </button>
                  </div>

                  <div className="relative w-full sm:w-80">
                    <label htmlFor="project-search" className="visually-hidden">
                      Cari proyek portofolio
                    </label>
                    <Search
                      aria-hidden="true"
                      className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      id="project-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari GCP, Nmap, ESP32, OTB..."
                      className="w-full pl-10 pr-4 py-2.5 bg-[#FAF9F6] border border-zinc-300 text-sm text-[#09090B] placeholder:text-zinc-500 focus:outline-none focus:border-[#E11D74] focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter proyek berdasarkan bidang"
                className="tablist-scroll gap-2 border-b border-zinc-200 pb-3"
              >
                {CATEGORY_TABS.map((tab, idx) => {
                  const selected = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`archive-tab-${tab.id}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={(e) => {
                        setActiveCategory(tab.id);
                        e.currentTarget.scrollIntoView({
                          block: "nearest",
                          inline: "nearest",
                        });
                      }}
                      onKeyDown={(e) => handleCategoryTabKeyDown(e, idx)}
                      className={`min-h-[44px] px-4 py-2 text-sm font-semibold transition-colors ${
                        selected
                          ? "bg-[#09090B] text-white"
                          : "bg-[#F5F2EB] text-zinc-700 hover:bg-[#FCE7F3]"
                      }`}
                    >
                      {tab.label}{" "}
                      <span
                        className={
                          selected ? "text-[#F472B6]" : "text-[#E11D74]"
                        }
                      >
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id="archive-tabpanel"
                role="tabpanel"
                aria-labelledby={`archive-tab-${activeCategory}`}
              >
                {filteredProjects.length === 0 ? (
                  <div className="py-14 text-center border border-zinc-200 bg-[#FAF9F6] space-y-3">
                    <p className="text-base font-medium text-[#09090B]">
                      Tidak ditemukan untuk &ldquo;{searchQuery}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setActiveCategory("all");
                      }}
                      className="px-5 py-2.5 bg-[#09090B] text-white text-sm font-semibold hover:bg-[#E11D74] transition-colors"
                    >
                      Reset Filter
                    </button>
                  </div>
                ) : archiveViewMode === "index" ? (
                  /* COMPACT EDITORIAL INDEX TABLE + HOVER PREVIEW PLATE */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
                    <div className="lg:col-span-8 divide-y divide-black/10 border-y border-black/15">
                      {filteredProjects.map((project) => {
                        const catStyle = CATEGORY_ACCENTS[project.category];
                        return (
                          <button
                            key={project.id}
                            type="button"
                            onMouseEnter={() =>
                              setHoveredIndexImg(project.image)
                            }
                            onFocus={() => setHoveredIndexImg(project.image)}
                            onClick={() => setSelectedProject(project)}
                            className="w-full py-3.5 px-3 text-left flex items-center justify-between gap-4 hover:bg-[#F5F2EB] transition-colors group"
                          >
                            <div className="flex items-baseline gap-4 min-w-0">
                              <span className="font-mono text-xs font-bold text-zinc-500 shrink-0 w-7">
                                #{project.number}
                              </span>
                              <div className="min-w-0">
                                <div className="font-display font-bold text-sm sm:text-base text-[#09090B] group-hover:text-[#E11D74] transition-colors truncate">
                                  {project.title}
                                </div>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mt-0.5">
                                  <span
                                    className={`font-semibold ${catStyle.labelColor}`}
                                  >
                                    {project.categoryLabel}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono truncate">
                                    {project.metrics[0]?.value}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#E11D74] shrink-0" />
                          </button>
                        );
                      })}
                    </div>

                    <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
                      <div className="bg-[#09090B] p-3 border border-black/20 frame-brackets-dark shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]">
                        <div className="aspect-[16/10] bg-black overflow-hidden">
                          <img
                            src={hoveredIndexImg}
                            alt="Pratinjau proyek terpilih"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="pt-2.5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                          <span>PREVIEW PLATE</span>
                          <span className="text-[#F472B6]">CLICK ROW TO OPEN</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* GALLERY GRID MODE */
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                      {displayedProjects.map((project) => {
                        const catStyle = CATEGORY_ACCENTS[project.category];
                        return (
                          <article
                            key={project.id}
                            className="editorial-project-card group relative flex flex-col justify-between bg-[#FAF9F6] border border-[#09090B]/15 hover:border-[#09090B] shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                          >
                            {/* Category Color Accent Top Hairline */}
                            <div
                              aria-hidden="true"
                              className={`h-[3px] w-full ${catStyle.bar}`}
                            />

                            <div className="p-3">
                              <div
                                data-cursor-label="DETAIL"
                                className="relative aspect-[16/10] bg-[#09090B] overflow-hidden border border-black/10"
                              >
                                <img
                                  src={project.image}
                                  alt={project.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                                />
                                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-[#09090B]/90 text-white text-[11px] font-mono font-bold">
                                  #{project.number}
                                </span>
                                {project.liveDemoUrl && (
                                  <span className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-[#E11D74] text-white text-[11px] font-mono font-bold">
                                    LIVE DEMO
                                  </span>
                                )}
                              </div>

                              <div className="bg-white border border-black/5 p-4 mt-3 space-y-2.5">
                                <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                                  <span
                                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 ${catStyle.badge}`}
                                  >
                                    {project.categoryLabel}
                                  </span>
                                  <span className="text-zinc-500">
                                    {project.year}
                                  </span>
                                </div>

                                <h3 className="font-display font-bold text-base text-[#09090B] leading-snug line-clamp-2">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedProject(project)}
                                    className="editorial-card-trigger text-left hover:text-[#E11D74] transition-colors"
                                  >
                                    {project.title}
                                  </button>
                                </h3>

                                <div className="flex flex-wrap gap-1">
                                  {project.techStack.slice(0, 2).map((t) => (
                                    <span
                                      key={t}
                                      className="px-2 py-0.5 bg-[#F5F2EB] text-zinc-700 text-[11px] font-mono font-medium"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="px-4 py-3 border-t border-black/10 bg-white flex items-center justify-between gap-2">
                              <span className="text-xs font-mono font-bold text-[#09090B] truncate">
                                {project.metrics[0]?.value}
                              </span>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {project.liveDemoUrl && (
                                  <a
                                    href={project.liveDemoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="relative z-10 px-2.5 py-1 bg-[#F5F2EB] text-xs font-mono font-bold text-[#E11D74] hover:bg-[#E11D74] hover:text-white transition-colors"
                                  >
                                    Demo
                                  </a>
                                )}
                                <span
                                  aria-hidden="true"
                                  className="inline-flex items-center gap-1 px-3 py-1 bg-[#09090B] text-white group-hover:bg-[#E11D74] text-xs font-mono font-bold transition-colors"
                                >
                                  <span>Detail</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>

                    {filteredProjects.length > 9 && (
                      <div className="pt-8 flex justify-center">
                        <button
                          type="button"
                          onClick={() => setShowAllProjects((v) => !v)}
                          className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#09090B] text-white hover:bg-[#E11D74] text-sm font-mono font-bold uppercase tracking-wider transition-colors shadow-lg"
                        >
                          <span>
                            {isExpandedArchive
                              ? "Ringkas Daftar Proyek"
                              : `Tampilkan Semua ${filteredProjects.length} Proyek (+${filteredProjects.length - 9} lainnya)`}
                          </span>
                          {isExpandedArchive ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            PORTOFOLIO DESAIN VISUAL — EDITORIAL PRINT & SOCIAL GALLERY
        =================================================================== */}
        <VisualDesignShowcase />

        {/* ===================================================================
            SERTIFIKASI & PUBLIKASI MAGAZINE SHELF
        =================================================================== */}
        <section
          id="credentials"
          className="deferred-section bg-drafting-dark text-white py-20 lg:py-24 border-b border-white/15"
        >
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-20">
            <div data-bento-group className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="font-serif italic text-2xl text-[#F472B6]">
                    Verified Credentials
                  </span>
                  <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-white uppercase">
                    Sertifikasi &amp; Badges ({String(totalCerts).padStart(2, "0")})
                    <span className="text-[#E11D74]">.</span>
                  </h2>
                </div>
                <span className="px-3.5 py-1.5 bg-[#F5F2EB] text-[#09090B] text-xs font-mono font-bold w-fit">
                  LINKEDIN · GOOGLE CLOUD · PTESOL 550
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {PROFILE_DATA.certifications.map((cert, i) => {
                  const fallbackVisuals: Record<string, string> = {
                    "cert-basic-cyber": "/projects/netsec-wpa2-crack.png",
                    "cert-ml-beginner": "/projects/ds-phishing-eval.png",
                    "cert-python-basic": "/projects/ai-image-proc.png",
                  };
                  const visualSrc = cert.badgeImage || fallbackVisuals[cert.id];
                  const isWideSpotlight = i === 0 || i === 5;
                  const isWarmPaper = i % 3 === 1;
                  const isWhiteCard = i % 3 === 2;

                  return (
                    <article
                      key={cert.id}
                      data-bento-tile
                      data-tilt-card
                      className={`border p-3.5 hover:-translate-y-1 transition-all duration-300 flex ${
                        isWideSpotlight
                          ? "lg:col-span-2 flex-col sm:flex-row items-stretch gap-4 frame-brackets-dark"
                          : "flex-col justify-between gap-3"
                      } ${
                        isWarmPaper
                          ? "bg-[#F5F2EB] text-[#09090B] border-[#09090B]/20"
                          : isWhiteCard
                            ? "bg-white text-[#09090B] border-white"
                            : "bg-[#111115] text-white border-white/15 hover:border-[#E11D74]"
                      }`}
                    >
                      {visualSrc && (
                        <div
                          className={`relative bg-black overflow-hidden border border-black/15 shrink-0 ${
                            isWideSpotlight
                              ? "h-48 sm:h-auto sm:w-[46%]"
                              : "h-44 w-full"
                          }`}
                        >
                          <img
                            src={visualSrc}
                            alt={cert.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                          <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 bg-[#E11D74] text-white text-[11px] font-mono font-bold shadow">
                            {cert.source === "Google Cloud Skills Boost"
                              ? "GCP SKILL BADGE"
                              : "VERIFIED LINKEDIN"}
                          </span>
                        </div>
                      )}

                      <div className="px-1.5 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                            <span
                              className={`px-2 py-0.5 ${
                                isWarmPaper || isWhiteCard
                                  ? "bg-[#09090B] text-white"
                                  : "bg-[#E11D74] text-white"
                              }`}
                            >
                              0{i + 1} · {cert.tag}
                            </span>
                            <span className="opacity-70">{cert.year}</span>
                          </div>
                          <h3 className="font-display font-bold text-base sm:text-lg leading-snug">
                            {cert.title}
                          </h3>
                          <p
                            className={`text-xs leading-relaxed ${
                              isWarmPaper || isWhiteCard
                                ? "text-zinc-600"
                                : "text-zinc-400"
                            }`}
                          >
                            {cert.credentialDetail}
                          </p>
                        </div>

                        <div
                          className={`pt-2 border-t text-[11px] font-mono ${
                            isWarmPaper || isWhiteCard
                              ? "border-black/10 text-zinc-600"
                              : "border-white/10 text-zinc-400"
                          }`}
                        >
                          {cert.issuer}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <PublicationMagazineShelf
              publications={PROFILE_DATA.publications}
              onOpenProjectRef={(projectRefId) => {
                const found = PROJECTS_DATA.find((p) => p.id === projectRefId);
                if (found) setSelectedProject(found);
              }}
            />
          </div>
        </section>

        {/* ===================================================================
            KONTAK — EDITORIAL CTA + ACCESSIBLE WARM PAPER FORM + CALICO CAT
        =================================================================== */}
        <footer
          id="contact"
          className="deferred-section relative bg-drafting-dark text-white pt-28 pb-12 overflow-x-clip"
        >
          <SignalWaveCanvas
            className="absolute inset-0 w-full h-full z-0 opacity-60"
            intensity={0.95}
          />

          <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div
                  data-tilt-card
                  className="relative bg-[#E11D74] text-white p-7 sm:p-9 space-y-5 overflow-visible shadow-[0_2.8px_2.2px_rgba(0,0,0,0.034),0_6.7px_5.3px_rgba(0,0,0,0.048),0_12.5px_10px_rgba(0,0,0,0.06),0_22.3px_17.9px_rgba(0,0,0,0.072),0_41.8px_33.4px_rgba(0,0,0,0.086),0_100px_80px_rgba(0,0,0,0.12)]"
                >
                  {/* Waving Calico Cat perched cleanly above CTA Box */}
                  <div className="hidden sm:block absolute -top-[88px] right-7 z-30">
                    <CatCompanion
                      src="/cats/cat-calico.png"
                      name="Calico Belang Tiga"
                      messages={[
                        "yuk kolaborasi! ♥",
                        "hire zaskia dong~",
                        "meow~ kirim email!",
                        "dadah~ ♥",
                      ]}
                      sizeClass="w-24 h-24"
                      bubbleSide="top"
                    />
                  </div>
                  <div className="font-serif italic text-3xl text-pink-100">
                    Open for Collaboration
                  </div>
                  <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[0.92] uppercase">
                    Yuk Kolaborasi!
                  </h2>
                  <p className="text-sm font-medium text-pink-100 max-w-xl">
                    Terbuka untuk magang Cybersecurity, Network/SDN Engineering,
                    Cloud Infrastructure, IoT &amp; kolaborasi riset ilmiah.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      data-magnetic="0.18"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F5F2EB] text-[#09090B] hover:bg-[#09090B] hover:text-white text-sm font-bold transition-colors"
                    >
                      <span>Kirim Email</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 px-5 py-3.5 bg-black/25 hover:bg-black/40 text-sm font-semibold text-white transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Salin Email</span>
                        </>
                      )}
                    </button>
                    <a
                      href={PROFILE_DATA.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 bg-black/25 hover:bg-black/40 text-sm font-semibold text-white transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>CV Magang</span>
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border border-white/15 divide-y sm:divide-y-0 sm:grid-rows-2 bg-[#09090B]/90">
                  {[
                    {
                      icon: <Mail className="w-4 h-4 text-[#E11D74]" />,
                      label: "Email",
                      val: PROFILE_DATA.email,
                      href: `mailto:${PROFILE_DATA.email}`,
                    },
                    {
                      icon: <Globe className="w-4 h-4 text-[#2563EB]" />,
                      label: "LinkedIn",
                      val: PROFILE_DATA.linkedinHandle,
                      href: PROFILE_DATA.linkedin,
                    },
                    {
                      icon: <Phone className="w-4 h-4 text-[#059669]" />,
                      label: "Telepon / WA",
                      val: PROFILE_DATA.phone,
                      href: `tel:${PROFILE_DATA.phone.replace(/\s|-/g, "")}`,
                    },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="border-white/10 border p-5 flex items-center gap-3.5 hover:bg-white/[0.04] transition-colors group"
                    >
                      <span className="w-9 h-9 bg-white/[0.06] flex items-center justify-center shrink-0">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-mono text-zinc-400">
                          {item.label}
                        </div>
                        <div className="text-sm font-semibold text-white group-hover:text-[#F472B6] transition-colors truncate">
                          {item.val}
                        </div>
                      </div>
                    </a>
                  ))}

                  <div className="border-white/10 border p-5 flex items-center gap-3.5">
                    <span className="w-9 h-9 bg-white/[0.06] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#D97706]" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-zinc-400">
                        Domisili
                      </div>
                      <div className="text-sm font-semibold text-white truncate">
                        Bandung, Jawa Barat
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F5F2EB] text-[#09090B] frame-brackets-light p-7 sm:p-9 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="font-serif italic text-2xl text-[#E11D74]">
                    Direct Note
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                    Kirim Pesan<span className="text-[#E11D74]">.</span>
                  </h3>

                  <div
                    role="group"
                    aria-label="Pilih topik kolaborasi"
                    className="flex flex-wrap gap-1.5"
                  >
                    {CONTACT_TOPICS.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setContactTopic(topic)}
                        aria-pressed={contactTopic === topic}
                        className={`px-2.5 py-1 text-[11px] font-mono font-bold transition-colors ${
                          contactTopic === topic
                            ? "bg-[#E11D74] text-white"
                            : "bg-white text-zinc-700 hover:bg-[#FCE7F3] hover:text-[#9D174D]"
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSendMailto} className="space-y-3.5">
                  <div className="space-y-1">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono font-bold text-zinc-700"
                    >
                      Nama / Instansi
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="organization"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Contoh: PT Telkom Indonesia / Rekruter"
                      className="w-full px-4 py-3 bg-white border border-zinc-300 text-sm text-[#09090B] placeholder:text-zinc-500 focus:outline-none focus:border-[#E11D74]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="contact-msg"
                      className="text-xs font-mono font-bold text-zinc-700"
                    >
                      Pesan Singkat
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Tulis rencana magang, proyek, atau riset..."
                      className="w-full px-4 py-3 bg-white border border-zinc-300 text-sm text-[#09090B] placeholder:text-zinc-500 focus:outline-none focus:border-[#E11D74]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#09090B] text-white hover:bg-[#E11D74] text-sm font-mono font-bold uppercase tracking-wider transition-colors"
                  >
                    Buka Draft Email →
                  </button>

                  {mailNotice && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="text-xs font-semibold text-[#9D174D]"
                    >
                      {mailNotice}
                    </p>
                  )}
                </form>
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-400">
              <div>© 2026 ZASKIA AZ ZAHRA · S1 SISTEM TELEKOMUNIKASI UPI</div>
              <button
                type="button"
                onClick={() => navigateWithShutter("top", "Kembali ke Atas")}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/10 hover:bg-[#E11D74] text-white font-semibold transition-colors"
              >
                <span>Kembali ke Atas</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </footer>
      </main>

      <ProjectModal
        project={selectedProject}
        allProjects={PROJECTS_DATA}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

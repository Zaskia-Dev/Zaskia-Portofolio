"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, ArrowUpRight, Shield, Activity, Cpu } from "lucide-react";

type SimTab = "sdn" | "pentest" | "iot";

const PENTEST_STEPS = [
  {
    cmd: "nmap -sV -O --osscan-guess 192.168.56.20",
    out: "[+] Host 192.168.56.20 is UP (0.00066s latency · 1 hop RTT 1.42 ms)\n[+] Open Ports: 22/tcp OpenSSH 10.2p1 | 23/tcp Telnet | 80/tcp Apache 2.4.66 | 3306/tcp MariaDB\n[!] Remediation: sudo ufw enable -> Telnet & MariaDB blocked externally",
    label: "Phase 01 · Nmap Recon & UFW Audit",
  },
  {
    cmd: "aircrack-ng -w wordlist.txt -b 02:00:00:00:01:00 capture-01.cap && tshark -Y http.request.method==POST",
    out: "[+] Captured 4-Way EAPOL Handshake (M1-M4) on Channel 6\n[KEY FOUND!] [ 12345678 ] — PMK & PTK derived\n[!] Decrypted 802.11 CCMP HTTP POST -> Migrated to WPA3-SAE & TLS 1.3",
    label: "Phase 02 · WPA2-PSK Handshake Audit",
  },
  {
    cmd: "virustotal-graph --ioc 43.138.116.60 --expand-relations --dns-node 8.8.8.8",
    out: "[!] Threat Intel Match: 43.138.116.60 (AS 45090) -> 9/92 Vendors Malicious (Score: -11)\n[+] Cobalt Strike Team Server & C2 Cache Artifact (c2_cache.json) Mapped\n[+] Passive DNS Replication Checked -> IOC Blocklist Rules Exported",
    label: "Phase 03 · VirusTotal Cobalt Strike IOC",
  },
];

export default function InteractiveSimLab() {
  const [activeTab, setActiveTab] = useState<SimTab>("sdn");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // 1. SDN Simulator State
  const [offeredLoad, setOfferedLoad] = useState<number>(14);
  const sdnMetrics = (() => {
    const L = offeredLoad;
    const tpA = Math.min(9.91, L);
    const tpB = Math.min(8.93, L);
    const tpC =
      L <= 10
        ? L
        : L <= 14
          ? 8.01 + ((L - 8) / 6) * 5.57
          : Math.min(16.8, 13.58 + ((L - 14) / 8) * 2.51);

    const lossA = L <= 10 ? 0 : Number((((L - 9.91) / L) * 100).toFixed(1));
    const lossB = L <= 9 ? 0 : Number((((L - 8.93) / L) * 100).toFixed(1));
    const lossC = L <= 10 ? 0 : Number((((L - tpC) / L) * 100).toFixed(1));

    const rttA = L <= 10 ? 11.4 : Math.round(11.4 + ((L - 10) / 4) * 202.5);
    const rttB = 11.2;
    const rttC = L <= 10 ? 13.5 : Math.round(22 + ((L - 10) / 12) * 21.4);

    const split1 = L <= 10 ? 58.0 : 50.5;
    const split2 = Number((100 - split1).toFixed(1));
    const meterDrops = L <= 18 ? 0 : Math.round((L - 18) * 560);

    return {
      tpA: tpA.toFixed(2),
      tpB: tpB.toFixed(2),
      tpC: tpC.toFixed(2),
      lossA,
      lossB,
      lossC,
      rttA,
      rttB,
      rttC,
      split1,
      split2,
      meterDrops,
    };
  })();

  // 2. Pentest & Recon Terminal State
  const [pentestStep, setPentestStep] = useState<number>(3);

  // 3. ESP8266 NodeMCU Anti-Spill 1-Sensor Station State
  // HC-SR04 mounted above nozzle:
  // - Empty / no bottle: distanceCm > 18 cm (28 cm)
  // - Bottle locked (< 18 cm, empty cup bottom around 16.5 cm)
  // - Water level rises as distance drops from 16.5 cm down to 6.5 cm (Anti-Spill Cutoff!)
  const [bottlePlaced, setBottlePlaced] = useState<boolean>(true);
  const [waterPercent, setWaterPercent] = useState<number>(0);
  const [isFilling, setIsFilling] = useState<boolean>(false);
  const [refillsDone, setRefillsDone] = useState<number>(48);

  useEffect(() => {
    if (!isFilling) return;
    if (!bottlePlaced) {
      setIsFilling(false);
      return;
    }
    const timer = window.setInterval(() => {
      setWaterPercent((prev) => {
        if (prev + 5 >= 100) {
          setIsFilling(false);
          setRefillsDone((b) => b + 1);
          return 100;
        }
        return prev + 5;
      });
    }, 120);
    return () => window.clearInterval(timer);
  }, [isFilling, bottlePlaced]);

  const distanceCm = !bottlePlaced
    ? 28.4
    : Number((16.5 - (waterPercent / 100) * 10.0).toFixed(1));

  const tabs: { id: SimTab; num: string; label: string; icon: React.ReactNode }[] = [
    {
      id: "sdn",
      num: "01",
      label: "OpenFlow 1.3 QoS",
      icon: <Activity className="w-4 h-4" />,
    },
    {
      id: "pentest",
      num: "02",
      label: "Nmap, WPA2 & VT",
      icon: <Shield className="w-4 h-4" />,
    },
    {
      id: "iot",
      num: "03",
      label: "ESP8266 Anti-Spill",
      icon: <Cpu className="w-4 h-4" />,
    },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;
    else return;

    e.preventDefault();
    setActiveTab(tabs[nextIdx].id);
    const btn = tabRefs.current[nextIdx];
    btn?.focus();
    btn?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  return (
    <div className="rounded-3xl border border-white/15 bg-[#111115] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
      {/* Accessible WAI-ARIA Single-Row Scrollable Tab Bar */}
      <div
        role="tablist"
        aria-label="Pilih simulator interaktif rekayasa"
        className="tablist-scroll border-b border-white/15 bg-[#09090B] px-3 pt-3 gap-2"
      >
        {tabs.map((t, idx) => {
          const selected = activeTab === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`sim-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={(e) => {
                setActiveTab(t.id);
                e.currentTarget.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                });
              }}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`px-5 py-3.5 rounded-t-xl text-xs sm:text-sm font-mono transition-colors flex items-center gap-2.5 ${
                selected
                  ? "bg-white text-[#09090B] font-bold"
                  : "text-zinc-300 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              <span className={selected ? "text-[#EC4899]" : "text-[#F472B6]"}>
                {t.num}
              </span>
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* PANEL 1: SDN QoS & Dynamic ECMP */}
      <div
        id="sim-panel-sdn"
        role="tabpanel"
        aria-labelledby="sim-tab-sdn"
        hidden={activeTab !== "sdn"}
        className="p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#EC4899]/20 text-[#F472B6] text-[11px] font-mono font-bold">
              JURNAL SINTA 3 SIMULATOR · TOPOLOGI MESH 16 HOST
            </span>
            <h3 className="font-display font-bold text-xl text-white">
              Offered Traffic Load Controller (h1 → h13)
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Geser beban trafik 8–22 Mbps untuk membandingkan OpenFlow 1.3
              Meter Table (CIR 9/18 Mbps) &amp; Dynamic ECMP terhadap jalur tunggal.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-[260px] sm:min-w-[340px]">
            <label
              htmlFor="sdn-load-slider"
              className="text-xs font-mono text-zinc-400 shrink-0"
            >
              Offered Load:
            </label>
            <input
              id="sdn-load-slider"
              type="range"
              min={8}
              max={22}
              step={1}
              value={offeredLoad}
              onChange={(e) => setOfferedLoad(Number(e.target.value))}
              className="w-full accent-[#EC4899] cursor-pointer"
            />
            <span className="px-4 py-2 rounded-xl bg-white text-[#09090B] font-mono text-sm font-bold shrink-0 text-center tabular-nums">
              {offeredLoad} Mbps
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Baseline */}
          <div className="rounded-2xl bg-[#09090B] border border-white/10 p-5 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="font-display font-bold text-base text-white">
                01. Baseline
              </span>
              <span className="text-xs font-mono text-zinc-400">
                Single Path
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <div className="text-[11px] font-mono text-zinc-400">Throughput</div>
                <div className="font-display text-2xl font-extrabold text-white mt-0.5 tabular-nums">
                  {sdnMetrics.tpA}M
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-zinc-400">Loss</div>
                <div className="font-display text-2xl font-extrabold text-[#F472B6] mt-0.5 tabular-nums">
                  {sdnMetrics.lossA}%
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-zinc-400">Avg RTT</div>
                <div className="font-display text-2xl font-extrabold text-zinc-200 mt-0.5 tabular-nums">
                  {sdnMetrics.rttA}ms
                </div>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Bottleneck pada link tunggal 10 Mbps (100% trafik menumpuk di s1→s2).
            </p>
          </div>

          {/* Meter Only */}
          <div className="rounded-2xl bg-[#09090B] border border-white/10 p-5 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="font-display font-bold text-base text-white">
                02. Meter Only
              </span>
              <span className="text-xs font-mono text-zinc-400">
                CIR 9 Mbps
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <div className="text-[11px] font-mono text-zinc-400">Throughput</div>
                <div className="font-display text-2xl font-extrabold text-white mt-0.5 tabular-nums">
                  {sdnMetrics.tpB}M
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-zinc-400">Policed</div>
                <div className="font-display text-2xl font-extrabold text-zinc-200 mt-0.5 tabular-nums">
                  {sdnMetrics.lossB}%
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-zinc-400">Avg RTT</div>
                <div className="font-display text-2xl font-extrabold text-white mt-0.5 tabular-nums">
                  {sdnMetrics.rttB}ms
                </div>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Antrean switch stabil (11.2 ms), namun jalur kedua (s1→s3) belum aktif.
            </p>
          </div>

          {/* Proposed */}
          <div className="rounded-2xl bg-white text-[#09090B] p-5 space-y-4 border-2 border-[#EC4899]">
            <div className="flex items-baseline justify-between">
              <span className="font-display font-extrabold text-base text-[#09090B]">
                03. Meter + ECMP
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#EC4899] text-white text-[11px] font-bold">
                Proposed
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <div className="text-[11px] font-mono text-zinc-500">Throughput</div>
                <div className="font-display text-2xl font-extrabold text-[#09090B] mt-0.5 tabular-nums">
                  {sdnMetrics.tpC}M
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-zinc-500">Loss</div>
                <div className="font-display text-2xl font-extrabold text-[#EC4899] mt-0.5 tabular-nums">
                  {sdnMetrics.lossC}%
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-zinc-500">Avg RTT</div>
                <div className="font-display text-2xl font-extrabold text-[#09090B] mt-0.5 tabular-nums">
                  {sdnMetrics.rttC}ms
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-zinc-200">
              <div className="w-full h-2 rounded-full bg-zinc-200 overflow-hidden flex">
                <div
                  className="bg-[#EC4899] transition-all duration-300"
                  style={{ width: `${sdnMetrics.split1}%` }}
                />
                <div
                  className="bg-[#09090B] transition-all duration-300"
                  style={{ width: `${sdnMetrics.split2}%` }}
                />
              </div>
              <div className="text-[11px] font-mono text-zinc-600 flex items-center justify-between">
                <span>
                  Split: {sdnMetrics.split1}% / {sdnMetrics.split2}%
                </span>
                <span>Drop: {sdnMetrics.meterDrops} pkt</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PANEL 2: Cybersecurity Audit & Threat Intel Replay */}
      <div
        id="sim-panel-pentest"
        role="tabpanel"
        aria-labelledby="sim-tab-pentest"
        hidden={activeTab !== "pentest"}
        className="p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#EC4899]/20 text-[#F472B6] text-[11px] font-mono font-bold mb-1">
              KALI LINUX &amp; THREAT INTEL LAB
            </span>
            <h3 className="font-display font-bold text-xl text-white">
              Reconnaissance, Wireless Audit &amp; VirusTotal Replay
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setPentestStep(s)}
                className={`px-4 py-2 rounded-xl text-xs font-mono border transition-colors ${
                  pentestStep >= s
                    ? "bg-[#EC4899] text-white font-bold border-[#EC4899]"
                    : "bg-transparent text-zinc-300 border-white/20 hover:border-white/50"
                }`}
              >
                Phase 0{s}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#09090B] border border-white/15 p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-5">
          {PENTEST_STEPS.slice(0, pentestStep).map((st, i) => (
            <div
              key={i}
              className="space-y-2 border-b border-white/10 last:border-none pb-5 last:pb-0"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#F472B6] font-semibold">
                  kia@kali-lab:~#
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-[11px] text-zinc-200">
                  {st.label}
                </span>
              </div>
              <div className="text-white break-all">$ {st.cmd}</div>
              <pre className="text-zinc-300 whitespace-pre-wrap leading-relaxed pt-1">
                {st.out}
              </pre>
            </div>
          ))}
        </div>
      </div>

      {/* PANEL 3: ESP8266 NodeMCU 1-Sensor Anti-Spill + HTML5 Dashboards */}
      <div
        id="sim-panel-iot"
        role="tabpanel"
        aria-labelledby="sim-tab-iot"
        hidden={activeTab !== "iot"}
        className="p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-2xl border border-white/15 p-6 space-y-5 bg-[#09090B]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="px-2 py-0.5 rounded-md bg-[#EC4899]/20 text-[#F472B6] text-[10px] font-mono font-bold">
                  1-SENSOR OPTIMIZATION
                </span>
                <h3 className="font-display font-bold text-lg text-white mt-1">
                  ESP8266 Anti-Spill Refill Station
                </h3>
                <p className="text-xs font-mono text-zinc-400">
                  1× HC-SR04 Dual-Threshold (≤18 cm Start · ≤6.5 cm Cutoff)
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-xl text-xs font-mono bg-[#FCE7F3] text-[#BE185D] font-bold">
                {refillsDone} Refills Safe
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-zinc-400">Anti-Spill Water Level</span>
                <span className="text-white font-semibold tabular-nums">
                  {waterPercent}% Full · {distanceCm} cm from nozzle
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#EC4899] transition-all duration-150"
                  style={{ width: `${waterPercent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="text-zinc-400">HC-SR04 Ultrasonic</div>
                <div className="text-sm font-bold text-white mt-1 tabular-nums">
                  {!bottlePlaced
                    ? "28.4 cm (No Cup)"
                    : waterPercent >= 100
                      ? "≤ 6.5 cm (FULL)"
                      : `${distanceCm} cm (Locked)`}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="text-zinc-400">Relay Valve State</div>
                <div
                  className={`text-sm font-bold mt-1 ${
                    isFilling ? "text-[#F472B6]" : "text-white"
                  }`}
                >
                  {isFilling
                    ? "Pump ON (Filling)"
                    : waterPercent >= 100
                      ? "Auto-Cutoff Triggered"
                      : "Standby (Relay OFF)"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (!bottlePlaced) setBottlePlaced(true);
                  if (waterPercent >= 100) setWaterPercent(0);
                  setIsFilling(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-[#EC4899] text-white hover:bg-white hover:text-[#09090B] transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                Start Auto-Fill
              </button>

              <button
                type="button"
                onClick={() => setBottlePlaced((b) => !b)}
                className="px-4 py-2.5 rounded-xl text-xs font-mono border border-white/20 text-zinc-200 hover:border-[#F472B6] transition-colors"
              >
                {bottlePlaced ? "Lift Bottle (<100ms Cut)" : "Place Bottle (≤18cm)"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsFilling(false);
                  setWaterPercent(0);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-white/20 text-zinc-300 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 p-6 space-y-4 bg-[#09090B]">
            <h3 className="font-display font-bold text-lg text-white">
              Live Standalone HTML5 IoT Dashboards
            </h3>
            <div className="divide-y divide-white/10 border-t border-white/10">
              {[
                {
                  href: "/demos/karhutla-dashboard.html",
                  title: "01. Karhutla Early-Warning IoT Dashboard",
                  desc: "Real-time Temperature, Humidity & Smoke PPM Telemetry",
                },
                {
                  href: "/demos/smart-waste-bin-dashboard.html",
                  title: "02. Smart Waste Bin HC-SR04 Dashboard",
                  desc: "Ultrasonic Fill-Level & Threshold Alert Visualizer",
                },
                {
                  href: "/demos/dht-weather-dashboard.html",
                  title: "03. ESP32 DHT22 Weather Station Dashboard",
                  desc: "MQTT HiveMQ & Node-RED Weather Gauge Interface",
                },
              ].map((demo) => (
                <a
                  key={demo.href}
                  href={demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="DEMO"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#F472B6] transition-colors">
                      {demo.title}
                    </div>
                    <div className="text-xs text-zinc-400 mt-0.5">
                      {demo.desc}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#F472B6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

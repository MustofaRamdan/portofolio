"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Check,
  Copy,
  Globe,
  HardDrive,
  RefreshCw,
  Server,
  Terminal,
} from "lucide-react";
import { engineeringFocus, siteConfig } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

type TerminalTab = "profile" | "endpoints";

const rotatingRoles = [
  "RESTful API Architect",
  "Back-End Developer",
  "Full-Stack Web Engineer",
];

const focusIcons = [Server, HardDrive, Globe];

export function Hero() {
  const [activeTab, setActiveTab] = useState<TerminalTab>("profile");
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedJson, setCopiedJson] = useState(false);
  const [logRunId, setLogRunId] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  const handleCopyProfile = async () => {
    const payload = JSON.stringify(
      {
        name: "Mustofa Ramdan",
        role: "Back-End & Full-Stack",
        university: "STI — UNJ",
        core_stack: ["Laravel", "Go", "Next.js"],
        achievement: "Juara 2 LKS Web Tech",
        open_to: "Collaboration & Internship",
      },
      null,
      2
    );
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <section
      id="about"
      className="relative pt-6 pb-14 sm:pt-10 sm:pb-16 border-b border-border"
    >
      {/* Subtle monochrome dot-grid with radial fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-45 [background-image:radial-gradient(#262626_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_55%,transparent_100%)]"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <MotionReveal className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-mono text-text-muted">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-text opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-text" />
            </span>
            <span>{siteConfig.statusBadge}</span>
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.06]">
            {siteConfig.name}
          </h1>

          <div className="mt-2.5 h-6 flex items-center gap-2 font-mono text-xs sm:text-sm text-text-muted">
            <span className="text-text">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={rotatingRoles[roleIndex]}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="text-text/90"
              >
                {rotatingRoles[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <span
              aria-hidden="true"
              className="inline-block h-4 w-[2px] bg-text animate-pulse"
            />
          </div>

          <p className="mt-3 max-w-xl text-sm sm:text-base text-text-muted leading-relaxed">
            {siteConfig.subheadline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group/btn inline-flex items-center gap-2 rounded-md bg-cta-bg px-5 py-2.5 text-sm font-semibold text-cta-text hover:bg-cta-hover transition-all active:scale-[0.98]"
            >
              Lihat Proyek
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-md border border-border bg-bg/60 px-5 py-2.5 text-sm font-medium text-text hover:bg-surface hover:border-text/40 transition-all active:scale-[0.98]"
            >
              Hubungi Saya
            </a>

            <div className="flex items-center gap-2 sm:ml-1">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Mustofa Ramdan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg/60 text-text-muted hover:text-text hover:border-text/40 hover:bg-surface transition-all"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Mustofa Ramdan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg/60 text-text-muted hover:text-text hover:border-text/40 hover:bg-surface transition-all"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.1} className="lg:col-span-5 relative">
          {/* Subtle ambient glow behind terminal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06),transparent_70%)] blur-xl"
          />

          <div className="rounded-lg border border-border bg-surface/95 shadow-2xl overflow-hidden transition-colors hover:border-text/30">
            <div className="flex items-center justify-between border-b border-border bg-bg/80 px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
                <Terminal className="h-3.5 w-3.5 text-text" aria-hidden="true" />
                <span>mustofa@unj:~</span>
              </div>

              <div className="flex items-center gap-2">
                <div
                  role="tablist"
                  aria-label="Informasi sistem pengembang"
                  className="flex items-center gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "profile"}
                    onClick={() => setActiveTab("profile")}
                    className={`rounded px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      activeTab === "profile"
                        ? "bg-cta-bg text-cta-text font-semibold"
                        : "text-text-muted hover:text-text"
                    }`}
                  >
                    profile.json
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "endpoints"}
                    onClick={() => setActiveTab("endpoints")}
                    className={`rounded px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      activeTab === "endpoints"
                        ? "bg-cta-bg text-cta-text font-semibold"
                        : "text-text-muted hover:text-text"
                    }`}
                  >
                    endpoints.log
                  </button>
                </div>

                {activeTab === "profile" && (
                  <button
                    type="button"
                    onClick={handleCopyProfile}
                    aria-label="Salin JSON profil"
                    title="Salin JSON profil"
                    className="rounded border border-border p-1 text-text-muted hover:text-text hover:border-text/40 transition-colors cursor-pointer"
                  >
                    {copiedJson ? (
                      <Check className="h-3 w-3 text-text" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3 w-3" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 font-mono text-xs leading-relaxed text-text-muted min-h-[214px]">
              <AnimatePresence mode="wait">
                {activeTab === "profile" ? (
                  <motion.pre
                    key="profile"
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-x-auto whitespace-pre-wrap"
                  >
                    <code>
                      <span className="text-text-muted">{"{"}</span>
                      {"\n"}
                      {"  "}
                      <span className="text-text">&quot;name&quot;</span>:{" "}
                      <span className="text-text/90">
                        &quot;Mustofa Ramdan&quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-text">&quot;role&quot;</span>:{" "}
                      <span className="text-text/90">
                        &quot;Back-End &amp; Full-Stack&quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-text">&quot;university&quot;</span>:{" "}
                      <span className="text-text/90">
                        &quot;STI — UNJ&quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-text">&quot;core_stack&quot;</span>:
                      [
                      <span className="text-text/90">
                        &quot;Laravel&quot;, &quot;Go&quot;, &quot;Next.js&quot;
                      </span>
                      ],{"\n"}
                      {"  "}
                      <span className="text-text">&quot;achievement&quot;</span>
                      :{" "}
                      <span className="text-text/90">
                        &quot;Juara 2 LKS Web Tech&quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-text">&quot;open_to&quot;</span>:{" "}
                      <span className="text-text">
                        &quot;Collaboration &amp; Internship&quot;
                      </span>
                      {"\n"}
                      <span className="text-text-muted">{"}"}</span>
                    </code>
                  </motion.pre>
                ) : (
                  <motion.div
                    key={`endpoints-${logRunId}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-text-muted">
                        $ tail -f endpoints.log
                      </p>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setLogRunId((n) => n + 1)}
                          aria-label="Jalankan ulang simulasi log"
                          title="Re-run simulated log"
                          className="inline-flex items-center gap-1 rounded border border-border bg-bg px-1.5 py-0.5 text-[10px] text-text-muted hover:text-text hover:border-text/40 transition-colors cursor-pointer"
                        >
                          <RefreshCw className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>re-run</span>
                        </button>
                        <span className="inline-flex items-center gap-1.5 rounded border border-border bg-bg px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-text-muted">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-text animate-pulse"
                          />
                          simulated
                        </span>
                      </div>
                    </div>
                    <div className="rounded border border-border bg-bg p-2.5 space-y-1.5">
                      {[
                        { ep: "POST /api/lab-bookings", res: "201 Created · 12ms" },
                        { ep: "GET /api/bk/sessions", res: "200 OK · 8ms" },
                        { ep: "POST /worker/menfess", res: "202 Queued · 19ms" },
                        { ep: "POST /midtrans/webhook", res: "200 Verified · 14ms" },
                      ].map((row, idx) => (
                        <motion.div
                          key={row.ep}
                          initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: idx * 0.08 }}
                          className="flex items-center justify-between gap-2 hover:text-text transition-colors"
                        >
                          <span className="text-text truncate">{row.ep}</span>
                          <span className="text-[11px] text-text-muted shrink-0">
                            {row.res}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-0.5 text-[11px] text-text-muted">
                      <div>
                        status: <span className="text-text">healthy</span>
                      </div>
                      <div>
                        auth: <span className="text-text">Sanctum</span>
                      </div>
                      <div>
                        storage: <span className="text-text">MinIO</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Engineering Focus Bento Strip */}
      <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        {engineeringFocus.map((item, idx) => {
          const Icon = focusIcons[idx] ?? Server;
          return (
            <MotionReveal key={item.code} delay={0.05 * idx}>
              <SpotlightCard className="h-full bg-surface/75">
                <div className="p-4 sm:p-5 h-full flex flex-col">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-text-muted">
                      {item.code}
                    </span>
                    <Icon
                      className="h-4 w-4 text-text-muted group-hover/spot:text-text transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-3 text-sm font-semibold text-text">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}

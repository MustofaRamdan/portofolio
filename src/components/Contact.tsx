"use client";

import { useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Check, Copy, Mail } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { MotionReveal } from "./MotionReveal";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [launching, setLaunching] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const scrollToTop = () => {
    const startY = window.scrollY;
    if (startY <= 0) return;

    if (prefersReduced) {
      window.scrollTo(0, 0);
      return;
    }

    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    setLaunching(true);

    animate(startY, 0, {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        window.scrollTo(0, latest);
      },
      onComplete: () => {
        html.style.scrollBehavior = prevBehavior;
        setLaunching(false);
      },
    });
  };

  return (
    <footer id="contact" className="pt-20 pb-10 sm:pt-24">
      <MotionReveal>
        <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
          Get in Touch
        </p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-text">
          Mari Berkolaborasi.
        </h2>
        <p className="mt-4 max-w-xl text-sm sm:text-base text-text-muted leading-relaxed">
          Terbuka untuk kolaborasi proyek, magang, maupun diskusi seputar
          Back-End dan Full-Stack Web Development.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-md bg-cta-bg px-4 py-2.5 text-sm font-semibold text-cta-text hover:bg-cta-hover transition-all active:scale-[0.98] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Email disalin!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Salin Email</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text hover:bg-surface hover:border-text/40 transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text hover:bg-surface hover:border-text/40 transition-colors"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text hover:bg-surface hover:border-text/40 transition-colors"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>

        <div
          role="status"
          aria-live="polite"
          className="mt-3 h-5 font-mono text-xs text-text-muted"
        >
          {copied ? `Email disalin! (${siteConfig.email})` : siteConfig.email}
        </div>
      </MotionReveal>

      <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-mono text-sm font-semibold text-text">
            {siteConfig.monogram}{" "}
            <span className="font-normal text-text-muted">
              {siteConfig.brand}
            </span>
          </span>
          <span className="hidden sm:inline text-border" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-text/80" />
            Jakarta, Indonesia
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-5 text-xs text-text-muted"
          >
            {siteConfig.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-text transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            whileHover={prefersReduced ? undefined : { scale: 1.03 }}
            whileTap={prefersReduced ? undefined : { scale: 0.93 }}
            className="group/top relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-text hover:border-text/60 hover:shadow-[0_0_20px_-4px_rgba(255,255,255,0.25)] transition-all duration-300 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover/top:translate-x-full transition-transform duration-700"
            />
            <span className="relative z-10">
              {launching ? "Going up" : "Back to top"}
            </span>
            <span
              aria-hidden="true"
              className="relative z-10 flex h-4 w-4 items-center justify-center overflow-hidden rounded-full bg-cta-bg text-cta-text"
            >
              <ArrowUp className="h-2.5 w-2.5 transition-transform duration-300 group-hover/top:-translate-y-4" />
              <ArrowUp className="absolute h-2.5 w-2.5 translate-y-4 transition-transform duration-300 group-hover/top:translate-y-0" />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

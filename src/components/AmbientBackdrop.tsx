"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function AmbientBackdrop() {
  const prefersReduced = useReducedMotion();
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = auraRef.current;
    if (!el) return;

    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty("--ax", `${e.clientX}px`);
        el.style.setProperty("--ay", `${e.clientY}px`);
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, [prefersReduced]);

  return (
    <>
      {!prefersReduced && (
        <div
          ref={auraRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30"
          style={{
            background:
              "radial-gradient(640px circle at var(--ax, -999px) var(--ay, -999px), rgba(255, 255, 255, 0.04), transparent 60%)",
          }}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.028] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </>
  );
}

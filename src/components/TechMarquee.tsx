"use client";

import { motion, useReducedMotion } from "framer-motion";

const marqueeItems = [
  "LARAVEL",
  "GO (GIN)",
  "NEXT.JS",
  "TYPESCRIPT",
  "RESTFUL API",
  "PRISMA ORM",
  "MYSQL",
  "MINIO STORAGE",
  "MIDTRANS",
  "VERCEL",
  "RENDER WORKERS",
];

export function TechMarquee() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className="border-b border-border py-4 overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs tracking-widest text-text-muted">
          {marqueeItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="Ringkasan teknologi utama"
      className="relative border-b border-border py-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <motion.div
        className="flex w-max items-center gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 28,
        }}
      >
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs tracking-[0.2em] text-text-muted hover:text-text transition-colors whitespace-nowrap">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-border"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}


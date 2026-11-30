"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Search,
  X,
} from "lucide-react";
import { projects, siteConfig } from "@/data/portfolio";

type CommandAction = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  onSelect: () => void;
};

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-menu", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-menu", onOpenEvent);
    };
  }, []);

  const navigateTo = (href: string) => {
    setOpen(false);
    setQuery("");
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const actions: CommandAction[] = [
    ...siteConfig.navLinks.map((nav) => ({
      id: `nav-${nav.href}`,
      group: "Navigasi",
      label: `Ke bagian ${nav.label}`,
      hint: nav.href,
      onSelect: () => navigateTo(nav.href),
    })),
    ...projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Proyek",
      label: p.title,
      hint: p.category,
      onSelect: () => {
        setOpen(false);
        setQuery("");
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "smooth" });
      },
    })),
    {
      id: "action-copy-email",
      group: "Aksi Cepat",
      label: copied ? "Email disalin!" : `Salin Email (${siteConfig.email})`,
      hint: "Clipboard",
      onSelect: async () => {
        try {
          await navigator.clipboard.writeText(siteConfig.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${siteConfig.email}`;
        }
      },
    },
    {
      id: "action-cv",
      group: "Aksi Cepat",
      label: "Buka / Download CV (PDF)",
      hint: "Tab Baru",
      onSelect: () => {
        setOpen(false);
        window.open(siteConfig.cvUrl, "_blank", "noopener,noreferrer");
      },
    },
  ];

  const filtered = actions.filter((a) =>
    `${a.group} ${a.label} ${a.hint ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm pt-20 sm:pt-28 px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            className="w-full max-w-lg overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-text-muted shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari section, proyek, atau aksi cepat..."
                className="w-full bg-transparent text-sm text-text placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup command palette"
                className="rounded border border-border p-1 text-text-muted hover:text-text cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-text-muted">
                  Tidak ada hasil untuk &quot;{query}&quot;
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onSelect}
                    className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-sm text-text-muted hover:bg-bg hover:text-text transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.group === "Proyek" ? (
                        <FolderGit2 className="h-4 w-4 shrink-0 text-text-muted group-hover:text-text" />
                      ) : item.id === "action-copy-email" ? (
                        copied ? (
                          <Check className="h-4 w-4 shrink-0 text-text" />
                        ) : (
                          <Copy className="h-4 w-4 shrink-0 text-text-muted group-hover:text-text" />
                        )
                      ) : item.id === "action-cv" ? (
                        <FileText className="h-4 w-4 shrink-0 text-text-muted group-hover:text-text" />
                      ) : (
                        <ArrowRight className="h-4 w-4 shrink-0 text-text-muted group-hover:text-text" />
                      )}
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.hint && (
                      <span className="font-mono text-[11px] text-text-muted shrink-0">
                        {item.hint}
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-bg/60 px-4 py-2 font-mono text-[11px] text-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 text-[10px]">
                  Ctrl + K
                </kbd>
                <span>buka/tutup</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 text-[10px]">
                  ESC
                </kbd>
                <span>keluar</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


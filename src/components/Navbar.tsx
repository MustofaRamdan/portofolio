"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#about");

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((item) =>
      item.href.replace("#", "")
    );

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 12);

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveHref("#contact");
        return;
      }

      const offset = 140;
      let current = `#${sectionIds[0]}`;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = `#${id}`;
        }
      }

      setActiveHref(current);
    };

    const syncFromHash = () => {
      if (window.location.hash) {
        setActiveHref(window.location.hash);
      }
    };

    updateActiveSection();
    syncFromHash();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? "bg-bg/85 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6"
      >
        <a
          href="#about"
          onClick={() => setActiveHref("#about")}
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-text hover:text-text-muted transition-colors"
        >
          <span>{siteConfig.monogram}</span>
          <span className="hidden sm:inline text-text-muted font-normal">
            {siteConfig.brand}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {siteConfig.navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-sm transition-colors ${
                  isActive
                    ? "text-text font-medium"
                    : "text-text-muted hover:text-text"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-text"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-command-menu"))
            }
            aria-label="Buka command palette (Ctrl+K)"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-2.5 py-1.5 text-xs text-text-muted hover:text-text hover:border-text/40 transition-colors cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">Cari...</span>
            <kbd className="rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] leading-none text-text-muted">
              Ctrl K
            </kbd>
          </button>
          <a
            href={siteConfig.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-1.5 text-xs font-medium text-text hover:border-text/40 hover:bg-surface transition-colors"
          >
            Download CV
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="md:hidden inline-flex items-center justify-center rounded-md border border-border p-2 text-text hover:bg-surface transition-colors"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-border bg-bg/95 backdrop-blur-md px-5 py-4 space-y-3"
        >
          {siteConfig.navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setMenuOpen(false);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`block py-1.5 text-sm transition-colors ${
                  isActive
                    ? "text-text font-medium border-l-2 border-text pl-3"
                    : "text-text-muted hover:text-text"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={siteConfig.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-xs font-medium text-text hover:bg-surface transition-colors"
          >
            Download CV
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}

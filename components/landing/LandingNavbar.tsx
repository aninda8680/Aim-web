"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { landingCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

export function LandingNavbar({
  activeSection,
  scrolled,
}: {
  activeSection: string;
  scrolled: boolean;
}) {
  const { locale, hydrated } = usePreferences();
  const t = landingCopy[locale].nav;
  const motionPreference = useReducedMotion();
  const prefersReduced = hydrated && motionPreference;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      const firstLink = drawerRef.current?.querySelector<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      firstLink?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  const navItems = [
    { id: "aim-hardware", href: "#aim-hardware", label: t.hardware },
    { id: "specifications", href: "#specifications", label: t.specifications },
    { id: "aim-platform", href: "#aim-platform", label: t.saaya },
    { id: "workflow", href: "#workflow", label: t.workflow },
  ];

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname !== "/") return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <header
      data-scrolled={scrolled}
      data-menu-open={menuOpen}
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-150 ${
        scrolled
          ? "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
      }`}
    >
      <nav
        aria-label={t.mainLabel}
        className="mx-auto flex h-16 w-full items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-12"
      >
        <Link
          href="/"
          onClick={scrollToTop}
          className="inline-flex shrink-0 items-center gap-2.5 py-1.5 pr-1 lg:justify-self-start"
          aria-label="AIM by Harit Vikas"
        >
          <Image
            src="/hv-logo.webp"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
            priority
          />
          <Image
            src="/AIMlogo.png"
            alt=""
            width={62}
            height={24}
            className="h-5 w-auto object-contain brightness-110 sm:h-6"
            priority
          />
        </Link>

        {/* Desktop navigation links */}
        <div className="hidden h-full items-center gap-8 lg:flex lg:justify-self-center">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative inline-flex h-full items-center text-[13px] transition-colors duration-150 ${
                  isActive
                    ? "font-semibold text-[var(--text-primary)]"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : "landing-nav-underline"}
                    aria-hidden="true"
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="absolute inset-x-0 bottom-[8px] h-[2px] rounded-full bg-[var(--brand-secondary)]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop controls + CTA */}
        <div className="hidden items-center gap-2 lg:flex lg:justify-self-end">
          <LanguageSwitcher label={t.languageLabel} compact />
          <Link
            href="/login"
            className="ml-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-[2px] bg-[var(--brand-primary)] px-4 text-[13px] font-semibold text-[var(--brand-on-primary)] transition-colors duration-150 hover:bg-[var(--brand-hover)]"
          >
            <span>{t.signIn}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <LanguageSwitcher label={t.languageLabel} compact />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? t.closeMenu : t.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>


      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.mainLabel}
            initial={prefersReduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 lg:hidden overflow-y-auto"
          >
            <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-13 items-center justify-between py-3 text-base transition-colors ${
                      isActive
                        ? "font-semibold text-[var(--brand-secondary)]"
                        : "font-medium text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      size={16}
                      className="text-[var(--text-tertiary)]"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 space-y-3 pt-4">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-[var(--brand-primary)] px-5 text-sm font-semibold text-[var(--brand-on-primary)] transition-colors hover:bg-[var(--brand-hover)]"
              >
                <span>{t.signIn}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={closeMenu}
                className="flex min-h-11 w-full items-center justify-center rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-secondary)]"
              >
                {t.closeMenu}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

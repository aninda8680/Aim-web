"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LOCALES, type Locale } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";

export function LanguageSwitcher({
  label = "Language",
  compact = false,
  align = "right",
  direction = "down",
  onSelectCallback,
}: {
  label?: string;
  compact?: boolean;
  align?: "left" | "right";
  direction?: "down" | "up";
  onSelectCallback?: () => void;
}) {
  const { locale, setLocale } = usePreferences();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const active = LOCALES.find((l) => l.value === locale) ?? LOCALES[0];

  const handleSelect = (next: Locale) => {
    setLocale(next);
    setOpen(false);
    onSelectCallback?.();
    triggerRef.current?.focus();
  };

  const handleOptionKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      optionRefs.current[(idx + 1) % LOCALES.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      optionRefs.current[(idx - 1 + LOCALES.length) % LOCALES.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      optionRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      optionRefs.current[LOCALES.length - 1]?.focus();
    }
  };

  return (
    <div className="relative inline-flex items-center" ref={wrapRef}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          setOpen((prev) => {
            const next = !prev;
            if (next) {
              const activeIdx = LOCALES.findIndex((l) => l.value === locale);
              window.requestAnimationFrame(() => {
                optionRefs.current[Math.max(0, activeIdx)]?.focus();
              });
            }
            return next;
          });
        }}
        className={`inline-flex items-center gap-1.5 min-h-10 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] transition-colors ${
          compact ? "px-2.5 text-xs font-semibold" : "px-3 text-xs font-semibold"
        }`}
      >
        <Globe size={14} className="text-[var(--text-secondary)]" aria-hidden="true" />
        <span>{compact ? active.shortLabel : active.label}</span>
        <ChevronDown
          size={13}
          className={`text-[var(--text-secondary)] transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={label}
          className={`absolute ${
            direction === "up" ? "bottom-[calc(100%+6px)]" : "top-[calc(100%+6px)]"
          } ${
            align === "left" ? "left-0" : "right-0"
          } z-60 min-w-[144px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 shadow-[var(--shadow-menu)] grid gap-0.5`}
        >
          {LOCALES.map((opt, idx) => {
            const selected = locale === opt.value;
            return (
              <button
                key={opt.value}
                ref={(el) => {
                  optionRefs.current[idx] = el;
                }}
                type="button"
                role="option"
                aria-selected={selected}
                onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                onClick={() => handleSelect(opt.value)}
                className={`flex w-full items-center justify-between gap-2 rounded-sm px-3 py-2 text-left text-xs font-medium transition-colors ${
                  selected
                    ? "bg-[var(--brand-subtle)] text-[var(--brand-primary)] font-semibold"
                    : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                <span>{opt.label}</span>
                {selected && <Check size={14} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { landingCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";

interface ZoneSpec {
  /** Vertical slice top % inside the probe container */
  bandTopPct: number;
  /** Vertical slice height % inside the probe container */
  bandHeightPct: number;
  /** Vertical center % for the external station & leader line */
  lineYPct: number;
  /** Left edge % where the hardware silhouette begins at this Y elevation */
  probeRightEdgePct: number;
}

const ZONE_GEOMETRY: ZoneSpec[] = [
  { bandTopPct: 72, bandHeightPct: 24, lineYPct: 84, probeRightEdgePct: 57 }, // 01 Lower stem
  { bandTopPct: 54, bandHeightPct: 18, lineYPct: 63, probeRightEdgePct: 57 }, // 02 Sensor array
  { bandTopPct: 37, bandHeightPct: 16, lineYPct: 45, probeRightEdgePct: 74 }, // 03 Nutrient module
  { bandTopPct: 5, bandHeightPct: 32, lineYPct: 21, probeRightEdgePct: 78 }, // 04 Top enclosure
];

const RULER_TICKS = Array.from({ length: 17 }, (_, i) => i);

export function HardwareShowcaseSection() {
  const { locale } = usePreferences();
  const t = landingCopy[locale].hardware;
  const probeAlt = landingCopy[locale].hero.probeAlt;
  const prefersReduced = useReducedMotion();
  const isIndic = locale === "bn" || locale === "hi";

  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = t.chapters.length;
  const activeChapter = t.chapters[activeIndex] ?? t.chapters[0];
  const activeGeo = ZONE_GEOMETRY[activeIndex] ?? ZONE_GEOMETRY[0];

  const handleStep = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + total) % total);
  };

  const onRowKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % total;
      setActiveIndex(next);
      rowRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + total) % total;
      setActiveIndex(prev);
      rowRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
      rowRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      const last = total - 1;
      setActiveIndex(last);
      rowRefs.current[last]?.focus();
    }
  };

  return (
    <section
      id="aim-hardware"
      aria-labelledby="hardware-title"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Header Band */}
        <div className="grid gap-6 border-b border-[var(--border-subtle)] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <div className="text-[11px] font-semibold tracking-[0.14em] text-[var(--brand-secondary)] uppercase">
              {t.sectionIndex}
            </div>
            <h2
              id="hardware-title"
              className={`mt-3 text-[clamp(30px,3.8vw,48px)] font-semibold text-[var(--text-primary)] ${
                isIndic
                  ? "leading-[1.24] tracking-[-0.01em]"
                  : "leading-[1.08] tracking-[-0.03em]"
              }`}
            >
              {t.title}
            </h2>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {t.lead}
            </p>
            <div className="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                {t.interactiveHint}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label={t.prevLabel}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-canvas)]"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <span className="tabular min-w-[54px] text-center text-xs font-semibold text-[var(--text-primary)]">
                  {activeChapter.number} / {t.chapters[total - 1]?.number}
                </span>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label={t.nextLabel}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-canvas)]"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Flagship Industrial Workbench */}
        <Reveal className="mt-10">
          <div className="grid border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:grid-cols-12">
            {/* Left: Grounded Probe Elevation + Animated Optical Caliper */}
            <div className="min-w-0 bg-[var(--bg-elevated)] lg:col-span-6">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3 text-[11px] font-semibold tracking-[0.12em] text-[var(--text-tertiary)] uppercase">
                <span>{t.probeLabel}</span>
                <span className="tabular text-[var(--brand-secondary)]">
                  {activeChapter.number} · {activeChapter.zoneLabel}
                </span>
              </div>

              <div className="relative flex min-h-[340px] items-end justify-center overflow-hidden px-12 pt-10 pb-0 sm:min-h-[430px] sm:px-16 lg:min-h-[500px]">
                {/* Left Vertical Calibration Scale */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 bottom-6 left-4 flex flex-col justify-between sm:left-6"
                >
                  {RULER_TICKS.map((tick) => (
                    <span
                      key={tick}
                      className={`block h-px bg-[var(--border-strong)] ${
                        tick % 4 === 0 ? "w-3 opacity-80" : "w-1.5 opacity-45"
                      }`}
                    />
                  ))}
                </div>

                {/* Animated Horizontal Inspection Caliper Band (spans full stage, unobstructive) */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    top: `${activeGeo.bandTopPct}%`,
                    height: `${activeGeo.bandHeightPct}%`,
                  }}
                  transition={{ duration: prefersReduced ? 0 : 0.36, ease: EASE_OUT_EXPO }}
                  className="pointer-events-none absolute inset-x-0 z-[1] border-y border-[var(--brand-secondary)]/35 bg-[var(--brand-secondary)]/[0.045]"
                >
                  <span className="absolute top-0 left-0 h-2 w-[2px] bg-[var(--brand-accent)]" />
                  <span className="absolute bottom-0 left-0 h-2 w-[2px] bg-[var(--brand-accent)]" />
                  <span className="absolute top-0 right-0 h-2 w-[2px] bg-[var(--brand-accent)]" />
                  <span className="absolute right-0 bottom-0 h-2 w-[2px] bg-[var(--brand-accent)]" />
                </motion.div>

                {/* Unobstructed Physical Hardware Elevation */}
                <div className="relative z-10 aspect-[900/1223] h-[290px] sm:h-[380px] lg:h-[430px]">
                  <Image
                    src="/aim-probe-cutout.webp"
                    alt={probeAlt}
                    fill
                    sizes="(max-width: 640px) 215px, (max-width: 1024px) 280px, 320px"
                    className="object-contain object-bottom select-none"
                  />
                </div>

                {/* External Right-Rail Interactive Stations + Dynamic Leader Line */}
                <div className="absolute inset-y-0 right-0 z-20 w-14 sm:w-20">
                  {ZONE_GEOMETRY.map((geo, idx) => {
                    const ch = t.chapters[idx];
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={ch.number}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${ch.number} ${ch.zoneLabel}: ${ch.title}`}
                        aria-pressed={isCurrent}
                        style={{ top: `${geo.lineYPct}%` }}
                        className="group absolute right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center sm:right-5 focus-visible:outline-2 focus-visible:outline-[var(--focus)]"
                      >
                        <span
                          className={`tabular flex h-6 w-6 items-center justify-center rounded-[2px] border text-[10px] font-bold transition-colors duration-150 ${
                            isCurrent
                              ? "border-[var(--brand-secondary)] bg-[var(--brand-accent)] text-[#111211]"
                              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] group-hover:border-[var(--brand-secondary)] group-hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {ch.number}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Datum Leader Connecting Probe Edge to Active Station */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    top: `${activeGeo.lineYPct}%`,
                    left: `${activeGeo.probeRightEdgePct}%`,
                  }}
                  transition={{ duration: prefersReduced ? 0 : 0.36, ease: EASE_OUT_EXPO }}
                  className="pointer-events-none absolute right-10 z-10 flex -translate-y-1/2 items-center sm:right-14"
                >
                  <span className="h-1.5 w-1.5 shrink-0 bg-[var(--brand-accent)]" />
                  <span className="h-px w-full bg-[var(--brand-secondary)]" />
                </motion.div>
              </div>
            </div>

            {/* Right: Active Technical Dossier + 4-Subsystem Selector */}
            <div className="flex min-w-0 flex-col justify-between border-t border-[var(--border-subtle)] lg:col-span-6 lg:border-t-0 lg:border-l">
              {/* Top Dossier: Full Technical Specification of Active Subsystem */}
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="border-l-2 border-[var(--brand-accent)] pl-3">
                    <div className="text-[10px] font-semibold tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                      {t.zoneLabelPrefix}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold tracking-wide text-[var(--brand-secondary)] uppercase">
                      {activeChapter.zoneLabel}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="tabular text-3xl font-semibold leading-none tracking-tight text-[var(--border-strong)] sm:text-4xl"
                  >
                    {activeChapter.number}
                  </span>
                </div>

                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeChapter.number}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="mt-6"
                  >
                    <h3 className="text-2xl font-semibold leading-snug tracking-[-0.02em] text-[var(--text-primary)] sm:text-[28px]">
                      {activeChapter.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {activeChapter.description}
                    </p>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-5">
                      <div>
                        <dt className="text-[11px] font-semibold tracking-[0.08em] text-[var(--text-tertiary)] uppercase">
                          {t.unitsLabel}
                        </dt>
                        <dd className="tabular mt-1 text-sm font-semibold text-[var(--text-primary)]">
                          {activeChapter.units}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold tracking-[0.08em] text-[var(--text-tertiary)] uppercase">
                          {t.telemetryOutputLabel}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                          {t.telemetryOutputValue}
                        </dd>
                      </div>
                    </dl>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Subsystem Index Matrix */}
              <div
                role="listbox"
                aria-label={t.interactiveHint}
                className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]"
              >
                {t.chapters.map((chapter, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={chapter.number}
                      ref={(el) => {
                        rowRefs.current[idx] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onKeyDown={(e) => onRowKeyDown(e, idx)}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative flex min-h-14 w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors duration-150 sm:px-8 ${
                        isActive
                          ? "bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                          : "bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={prefersReduced ? undefined : "hardware-dossier-active"}
                          aria-hidden="true"
                          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                          className="absolute inset-y-0 left-0 w-[3px] bg-[var(--brand-accent)]"
                        />
                      )}

                      <div className="flex min-w-0 items-center gap-3.5">
                        <span
                          className={`tabular shrink-0 text-xs font-bold ${
                            isActive
                              ? "text-[var(--brand-secondary)]"
                              : "text-[var(--text-tertiary)]"
                          }`}
                        >
                          {chapter.number}
                        </span>
                        <span className="text-sm leading-snug font-semibold text-[var(--text-primary)]">
                          {chapter.title}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden text-[11px] font-medium tracking-wider text-[var(--text-tertiary)] uppercase sm:inline">
                          {chapter.zoneLabel}
                        </span>
                        <span className="tabular text-xs font-medium text-[var(--text-secondary)]">
                          {chapter.units}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

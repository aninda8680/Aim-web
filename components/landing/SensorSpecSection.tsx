"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { landingCopy, type MetricKey } from "@/lib/i18n";
import {
  METRIC_BOUNDS,
  METRIC_KEYS,
  buildMetricPoints,
  buildSmoothCurvePath,
} from "@/lib/soilMetrics";
import { usePreferences } from "@/context/PreferencesContext";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";

const TIME_SLOTS = ["06:00", "08:30", "11:00", "14:00", "16:30", "19:00", "22:00"];

export function SensorSpecSection() {
  const { locale, hydrated } = usePreferences();
  const t = landingCopy[locale].specs;
  const motionPreference = useReducedMotion();
  const prefersReduced = hydrated && motionPreference;

  const [selected, setSelected] = useState<MetricKey>("moisture");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = t.parameters[selected];
  const bounds = METRIC_BOUNDS[selected];
  const pts = buildMetricPoints(active.series, bounds.min, bounds.max);
  const pathD = buildSmoothCurvePath(pts);

  const inspectIdx = hoveredIdx ?? active.series.length - 1;
  const inspectVal = active.formattedSeries[inspectIdx] ?? active.exampleValue;
  const inspectTime = TIME_SLOTS[inspectIdx] ?? t.timeAxis[2];

  const handleSelectMetric = (key: MetricKey) => {
    setSelected(key);
    setHoveredIdx(null);
  };

  const onTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % METRIC_KEYS.length;
      handleSelectMetric(METRIC_KEYS[next]);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + METRIC_KEYS.length) % METRIC_KEYS.length;
      handleSelectMetric(METRIC_KEYS[prev]);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      handleSelectMetric(METRIC_KEYS[0]);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      const last = METRIC_KEYS.length - 1;
      handleSelectMetric(METRIC_KEYS[last]);
      tabRefs.current[last]?.focus();
    }
  };

  return (
    <section
      id="specifications"
      aria-labelledby="specs-title"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 border-b border-[var(--border-subtle)] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="text-[11px] font-semibold tracking-[0.14em] text-[var(--brand-secondary)] uppercase">
              {t.sectionIndex}
            </div>
            <h2
              id="specs-title"
              className="mt-3 text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              {t.title}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-5">
            {t.lead}
          </p>
        </div>

        {/* Architectural Specification Index + Instrumentation Plot */}
        <Reveal className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label={t.title}
            className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-4"
          >
            {METRIC_KEYS.map((key, idx) => {
              const item = t.parameters[key];
              const isActive = selected === key;
              return (
                <button
                  key={key}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`spec-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`spec-panel-${key}`}
                  tabIndex={isActive ? 0 : -1}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                  onClick={() => handleSelectMetric(key)}
                  className={`flex min-h-14 w-full items-center justify-between gap-4 border-l-2 px-4 py-3 text-left transition-colors duration-150 ${
                    isActive
                      ? "border-l-[var(--brand-accent)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                      : "border-l-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/50 hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="text-sm font-semibold">{item.label}</span>
                  <span className="tabular text-xs font-medium text-[var(--text-tertiary)]">
                    {item.unit}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`spec-panel-${selected}`}
            role="tabpanel"
            aria-labelledby={`spec-tab-${selected}`}
            className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8 lg:col-span-8"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.12em] text-[var(--text-tertiary)] uppercase">
                    {t.unitLabel}: {active.unit}
                  </div>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {active.label}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                    {t.exampleLabel} · <span className="tabular">{inspectTime}</span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selected}-${inspectIdx}`}
                      initial={prefersReduced ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
                      className="tabular mt-0.5 text-[clamp(26px,2.5vw,34px)] font-semibold tracking-tight text-[var(--text-primary)]"
                    >
                      {inspectVal}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                  {active.summary}
                </p>
                <div className="border-l border-[var(--border-subtle)] pl-4">
                  <div className="text-[11px] font-semibold tracking-[0.1em] text-[var(--text-tertiary)] uppercase">
                    {t.purposeLabel}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {active.purpose}
                  </p>
                </div>
              </div>
            </div>

            {/* Calibrated Unembellished Technical Curve */}
            <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
              <div className="grid grid-cols-[auto_1fr] items-stretch gap-3">
                <div className="tabular flex flex-col justify-between py-2 text-right text-[10px] font-semibold text-[var(--text-tertiary)]">
                  <span>{active.maxDisplay}</span>
                  <span>{t.minLabel}: {active.minDisplay}</span>
                </div>

                <div className="relative bg-[var(--bg-elevated)]">
                  <svg
                    role="img"
                    aria-label={`${active.label} — ${t.illustrativeNote}`}
                    viewBox="0 0 520 170"
                    className="h-44 w-full text-[var(--brand-secondary)]"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="20"
                      x2="520"
                      y2="20"
                      stroke="var(--border-subtle)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                    <line
                      x1="0"
                      y1="85"
                      x2="520"
                      y2="85"
                      stroke="var(--border-subtle)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                      vectorEffect="non-scaling-stroke"
                    />
                    <line
                      x1="0"
                      y1="150"
                      x2="520"
                      y2="150"
                      stroke="var(--border-subtle)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />

                    <motion.path
                      d={pathD}
                      animate={{ d: pathD }}
                      transition={{ duration: prefersReduced ? 0 : 0.35, ease: EASE_OUT_EXPO }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  {/* Interactive Hover/Focus Crosshair Points */}
                  <div
                    className="absolute inset-0 grid grid-cols-7"
                    onMouseLeave={() => setHoveredIdx(null)}
                  >
                    {pts.map((pt, idx) => {
                      const isPointActive = idx === inspectIdx;
                      const topPct = (pt.y / 170) * 100;
                      const leftPct = (pt.x / 520) * 100;
                      const relLeft = `${((leftPct - (idx * 100) / 7) / (100 / 7)) * 100}%`;
                      return (
                        <button
                          key={TIME_SLOTS[idx]}
                          type="button"
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onFocus={() => setHoveredIdx(idx)}
                          onBlur={() => setHoveredIdx(null)}
                          aria-label={`${TIME_SLOTS[idx]}: ${active.formattedSeries[idx]}`}
                          className="relative h-full w-full cursor-crosshair bg-transparent focus-visible:bg-[var(--brand-secondary)]/8 focus-visible:outline-none"
                        >
                          {isPointActive && (
                            <span
                              aria-hidden="true"
                              style={{ left: relLeft }}
                              className="absolute inset-y-2 w-px -translate-x-1/2 bg-[var(--border-strong)]"
                            />
                          )}
                          <span
                            aria-hidden="true"
                            style={{ top: `${topPct}%`, left: relLeft }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${
                              isPointActive
                                ? "h-2.5 w-2.5 border border-[var(--bg-surface)] bg-[var(--brand-accent)]"
                                : "h-1.5 w-1.5 bg-[var(--brand-secondary)]/55"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between pl-12 text-[11px] font-medium text-[var(--text-tertiary)]">
                <span className="tabular">{t.timeAxis[0]}</span>
                <span className="tabular">{t.timeAxis[1]}</span>
                <span className="tabular">{t.timeAxis[2]}</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-secondary)]">
                <span>{t.hoverHint}</span>
                <span>{t.illustrativeNote}</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3-Stage Technical Signal Strip (divided by crisp 1px rules) */}
        <div className="mt-14 grid divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.pipeline.map((stage, idx) => (
            <div
              key={stage.step}
              className={`space-y-2 py-6 md:py-8 ${
                idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
              }`}
            >
              <div className="tabular text-xs font-bold text-[var(--brand-secondary)]">
                {stage.step}
              </div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {stage.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

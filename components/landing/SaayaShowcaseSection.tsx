"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  BatteryLow,
  CircleCheck,
  CloudOff,
  Download,
  Droplets,
  Globe,
  LayoutGrid,
  RadioTower,
  Thermometer,
  UserRound,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { landingCopy, LOCALES, portalCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";

type PreviewTheme = "light" | "dark";
type PreviewView = "overview" | "telemetry";

export function SaayaShowcaseSection() {
  const { locale } = usePreferences();
  const t = landingCopy[locale].saaya;
  const p = portalCopy[locale];
  const prefersReduced = useReducedMotion();

  const [previewTheme, setPreviewTheme] = useState<PreviewTheme>("light");
  const [previewView, setPreviewView] = useState<PreviewView>("overview");

  const activeLocaleLabel = LOCALES.find((l) => l.value === locale)?.shortLabel ?? "EN";
  const isDark = previewTheme === "dark";

  const surfaceVars = isDark
    ? {
        bgCanvas: "#111211",
        bgSubtle: "#181918",
        bgSurface: "#1B1C1B",
        bgMuted: "#2A2B2A",
        textPrimary: "#F4F4F3",
        textSecondary: "#A1A3A1",
        borderSubtle: "#2A2B2A",
        brandPrimary: "#F4F4F3",
        brandSecondary: "#18B87D",
        brandOnPrimary: "#111211",
        onlineText: "#18B87D",
        warningText: "#E2B466",
        warningBg: "#292214",
        warningBorder: "#5B4721",
      }
    : {
        bgCanvas: "#FFFFFF",
        bgSubtle: "#F4F4F3",
        bgSurface: "#FFFFFF",
        bgMuted: "#E6E6E4",
        textPrimary: "#111211",
        textSecondary: "#585A58",
        borderSubtle: "#E4E4E2",
        brandPrimary: "#111211",
        brandSecondary: "#0D7A52",
        brandOnPrimary: "#FFFFFF",
        onlineText: "#0D7A52",
        warningText: "#8C5810",
        warningBg: "#FAF3E6",
        warningBorder: "#E2CCA2",
      };

  const sampleDevices = [
    {
      id: "PLOT-C2",
      name: t.previewPlotLabels[2],
      temp: "27.8 °C",
      moisture: "36.0 %",
      battery: 18,
      low: true,
      updated: t.previewUpdatedLow,
    },
    {
      id: "PLOT-A1",
      name: t.previewPlotLabels[0],
      temp: "26.4 °C",
      moisture: "42.5 %",
      battery: 92,
      low: false,
      updated: t.previewUpdatedRecent,
    },
    {
      id: "PLOT-B4",
      name: t.previewPlotLabels[1],
      temp: "25.1 °C",
      moisture: "39.2 %",
      battery: 86,
      low: false,
      updated: t.previewUpdatedRecent,
    },
  ];

  const sampleTelemetryCards = [
    { label: p.detail.metrics.temperature, value: "26.4 °C" },
    { label: p.detail.metrics.moisture, value: "42.5 %" },
    { label: p.detail.metrics.ph, value: "6.85 pH" },
    { label: p.detail.metrics.ec, value: "1,420 µS/cm" },
    { label: p.detail.metrics.n, value: "65 mg/kg" },
    { label: p.detail.metrics.p, value: "42 mg/kg" },
    { label: p.detail.metrics.k, value: "81 mg/kg" },
    { label: p.detail.metrics.battery, value: "92%" },
  ];

  return (
    <section
      id="saaya-platform"
      aria-labelledby="saaya-title"
      className="border-b border-[#2A2B2A] bg-[#151615] py-16 text-[#F4F4F3] sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#2A2B2A] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="text-[11px] font-semibold tracking-[0.14em] text-[#18B87D] uppercase">
              {t.sectionIndex}
            </div>
            <h2
              id="saaya-title"
              className="mt-3 text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.12] tracking-[-0.025em] text-white"
            >
              {t.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A3A1]">{t.lead}</p>
          </div>

          {/* Interactive View & Theme Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label={t.title}
              className="inline-flex rounded-[2px] border border-[#2E302E] bg-[#1D1E1D] p-1"
            >
              {(["overview", "telemetry"] as const).map((view) => {
                const active = previewView === view;
                return (
                  <button
                    key={view}
                    type="button"
                    onClick={() => setPreviewView(view)}
                    aria-pressed={active}
                    className={`min-h-10 rounded-[2px] px-3.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#2C2E2C] text-white"
                        : "text-[#A1A3A1] hover:text-white"
                    }`}
                  >
                    {view === "overview" ? t.viewOverview : t.viewTelemetry}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label={landingCopy[locale].nav.themeLabel}
              className="inline-flex rounded-[2px] border border-[#2E302E] bg-[#1D1E1D] p-1"
            >
              {(["light", "dark"] as const).map((mode) => {
                const active = previewTheme === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPreviewTheme(mode)}
                    aria-pressed={active}
                    className={`min-h-10 rounded-[2px] px-3.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#F4F4F3] text-[#111211]"
                        : "text-[#A1A3A1] hover:text-white"
                    }`}
                  >
                    {mode === "light" ? t.themeLight : t.themeDark}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live SAAYA Portal Frame (explicitly labelled demonstration telemetry) */}
        <Reveal className="mt-10 border border-[#2C2D2C] bg-[#111211]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2B2A] bg-[#191A19] px-4 py-2.5 text-[11px]">
            <div className="flex items-center gap-2 font-semibold text-[#D6D7D5]">
              <span className="h-1.5 w-1.5 bg-[#11A46E]" aria-hidden="true" />
              <span>SAAYA</span>
              <span className="text-[#6F716F]">/</span>
              <span className="text-[#A1A3A1]">
                {previewView === "overview" ? p.shell.overview : "PLOT-A1"}
              </span>
            </div>
            <span className="font-medium text-[#A1A3A1]">{t.demoBadge}</span>
          </div>

          <div
            className="grid transition-colors duration-200 md:grid-cols-[200px_1fr]"
            style={{
              background: surfaceVars.bgCanvas,
              color: surfaceVars.textPrimary,
            }}
          >
            {/* Sidebar */}
            <aside
              aria-hidden="true"
              className="hidden flex-col justify-between border-r border-[#2A2B2A] bg-[#141514] p-4 text-[#F4F4F3] md:flex"
            >
              <div>
                <div className="flex items-center gap-2.5 pb-5">
                  <Image
                    src="/hv-logo.webp"
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                  <span className="text-sm font-semibold tracking-tight">SAAYA</span>
                </div>
                <div className="px-2 pb-2 text-[10px] font-semibold tracking-[0.14em] text-[#7D7F7D] uppercase">
                  {p.shell.workspace}
                </div>
                <div className="space-y-1">
                  <div
                    className={`flex items-center gap-2.5 rounded-[2px] px-2.5 py-2 text-xs font-medium ${
                      previewView === "overview"
                        ? "bg-[#232523] text-white"
                        : "text-[#A1A3A1]"
                    }`}
                  >
                    <LayoutGrid
                      size={14}
                      className={previewView === "overview" ? "text-[#18B87D]" : ""}
                    />
                    <span>{p.shell.overview}</span>
                  </div>
                  <div
                    className={`flex items-center gap-2.5 rounded-[2px] px-2.5 py-2 text-xs font-medium ${
                      previewView === "telemetry"
                        ? "bg-[#232523] text-white"
                        : "text-[#A1A3A1]"
                    }`}
                  >
                    <RadioTower
                      size={14}
                      className={previewView === "telemetry" ? "text-[#18B87D]" : ""}
                    />
                    <span>{p.shell.devices}</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-[2px] px-2.5 py-2 text-xs font-medium text-[#A1A3A1]">
                    <UserRound size={14} />
                    <span>{p.shell.account}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#2A2B2A] pt-3 text-[11px] text-[#8A8C8A]">
                <div className="font-semibold text-[#F4F4F3]">Harit Vikas Demo</div>
                <div className="truncate">field-team@example.com</div>
              </div>
            </aside>

            {/* Workspace Content */}
            <div className="min-w-0">
              <div
                className="flex h-12 items-center justify-between border-b px-4 text-xs sm:px-6"
                style={{ borderColor: surfaceVars.borderSubtle }}
              >
                <div className="flex items-center gap-1.5 font-medium">
                  <span style={{ color: surfaceVars.textSecondary }}>SAAYA</span>
                  <span style={{ color: surfaceVars.textSecondary }}>›</span>
                  <span className="font-semibold">
                    {previewView === "overview" ? p.shell.overview : "PLOT-A1"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold"
                    style={{
                      borderColor: surfaceVars.borderSubtle,
                      background: surfaceVars.bgSurface,
                    }}
                  >
                    <Globe size={11} aria-hidden="true" />
                    {activeLocaleLabel}
                  </span>
                  <span
                    className="grid h-6 w-6 place-items-center rounded-[2px] text-[11px] font-bold"
                    style={{
                      background: surfaceVars.brandPrimary,
                      color: surfaceVars.brandOnPrimary,
                    }}
                  >
                    H
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  {previewView === "overview" ? (
                    <motion.div
                      key="overview"
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div
                            className="text-[10px] font-semibold tracking-[0.14em] uppercase"
                            style={{ color: surfaceVars.textSecondary }}
                          >
                            {p.overview.eyebrow}
                          </div>
                          <div className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                            {p.overview.title}
                          </div>
                        </div>
                        <div
                          className="inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1.5 text-[11px] font-medium"
                          style={{
                            borderColor: surfaceVars.warningBorder,
                            background: surfaceVars.warningBg,
                            color: surfaceVars.warningText,
                          }}
                        >
                          <AlertTriangle size={12} aria-hidden="true" />
                          <span>{p.overview.statusAttention(1)}</span>
                        </div>
                      </div>

                      <div
                        className="grid grid-cols-2 divide-x divide-y border lg:grid-cols-4 lg:divide-y-0"
                        style={{
                          background: surfaceVars.bgSurface,
                          borderColor: surfaceVars.borderSubtle,
                        }}
                      >
                        {[
                          {
                            label: p.overview.metrics.total.label,
                            value: "3",
                            icon: RadioTower,
                            color: surfaceVars.textPrimary,
                          },
                          {
                            label: p.overview.metrics.online.label,
                            value: "3",
                            icon: CircleCheck,
                            color: surfaceVars.onlineText,
                          },
                          {
                            label: p.overview.metrics.offline.label,
                            value: "0",
                            icon: CloudOff,
                            color: surfaceVars.textSecondary,
                          },
                          {
                            label: p.overview.metrics.lowBattery.label,
                            value: "1",
                            icon: BatteryLow,
                            color: surfaceVars.warningText,
                          },
                        ].map((kpi) => {
                          const Icon = kpi.icon;
                          return (
                            <div
                              key={kpi.label}
                              className="p-3.5"
                              style={{ borderColor: surfaceVars.borderSubtle }}
                            >
                              <div className="flex items-center justify-between text-[11px] font-medium">
                                <span style={{ color: surfaceVars.textSecondary }}>
                                  {kpi.label}
                                </span>
                                <Icon size={13} style={{ color: kpi.color }} aria-hidden="true" />
                              </div>
                              <div
                                className="tabular mt-2 text-2xl font-semibold"
                                style={{ color: kpi.color }}
                              >
                                {kpi.value}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div
                        className="divide-y border"
                        style={{
                          background: surfaceVars.bgSurface,
                          borderColor: surfaceVars.borderSubtle,
                        }}
                      >
                        {sampleDevices.map((dev) => (
                          <div
                            key={dev.id}
                            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs"
                            style={{ borderColor: surfaceVars.borderSubtle }}
                          >
                            <div className="min-w-[140px]">
                              <div className="font-semibold">{dev.name}</div>
                              <div
                                className="mt-0.5 text-[11px]"
                                style={{
                                  color: dev.low
                                    ? surfaceVars.warningText
                                    : surfaceVars.textSecondary,
                                }}
                              >
                                {dev.updated}
                              </div>
                            </div>

                            <div className="tabular flex items-center gap-4 font-medium">
                              <span className="inline-flex items-center gap-1">
                                <Thermometer size={12} aria-hidden="true" />
                                {dev.temp}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Droplets size={12} aria-hidden="true" />
                                {dev.moisture}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="tabular flex items-center gap-1.5">
                                <span
                                  className="h-1.5 w-10 overflow-hidden"
                                  style={{ background: surfaceVars.bgMuted }}
                                >
                                  <span
                                    className="block h-full"
                                    style={{
                                      width: `${dev.battery}%`,
                                      background: dev.low
                                        ? surfaceVars.warningText
                                        : surfaceVars.brandSecondary,
                                    }}
                                  />
                                </span>
                                <span>{dev.battery}%</span>
                              </div>
                              <span
                                className="inline-flex items-center gap-1.5 font-semibold"
                                style={{ color: surfaceVars.onlineText }}
                              >
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ background: surfaceVars.onlineText }}
                                  aria-hidden="true"
                                />
                                {p.common.online}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="telemetry"
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-lg font-semibold tracking-tight sm:text-xl">
                            {t.previewPlotLabels[0]}
                          </div>
                          <div
                            className="text-[11px]"
                            style={{ color: surfaceVars.textSecondary }}
                          >
                            {t.previewUpdatedRecent} · 22.5726° N, 88.3639° E
                          </div>
                        </div>
                        <div
                          className="inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-xs font-semibold"
                          style={{
                            background: surfaceVars.brandPrimary,
                            color: surfaceVars.brandOnPrimary,
                          }}
                        >
                          <Download size={12} aria-hidden="true" />
                          <span>{t.previewExportLabel}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {sampleTelemetryCards.map((m) => (
                          <div
                            key={m.label}
                            className="border p-3"
                            style={{
                              background: surfaceVars.bgSurface,
                              borderColor: surfaceVars.borderSubtle,
                            }}
                          >
                            <div
                              className="truncate text-[11px] font-medium"
                              style={{ color: surfaceVars.textSecondary }}
                            >
                              {m.label}
                            </div>
                            <div className="tabular mt-1.5 text-base font-semibold sm:text-lg">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div
                        className="border p-4"
                        style={{
                          background: surfaceVars.bgSurface,
                          borderColor: surfaceVars.borderSubtle,
                        }}
                      >
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span>{t.previewChartLabel}</span>
                          <span
                            className="tabular text-[11px]"
                            style={{ color: surfaceVars.textSecondary }}
                          >
                            06:00 — 22:00
                          </span>
                        </div>
                        <svg viewBox="0 0 560 90" className="mt-3 h-20 w-full" aria-hidden="true">
                          <line
                            x1="0"
                            y1="22"
                            x2="560"
                            y2="22"
                            stroke={surfaceVars.borderSubtle}
                            strokeDasharray="3 3"
                          />
                          <line
                            x1="0"
                            y1="56"
                            x2="560"
                            y2="56"
                            stroke={surfaceVars.borderSubtle}
                            strokeDasharray="3 3"
                          />
                          <path
                            d="M 8 62 C 90 58, 130 48, 190 36 C 260 22, 330 28, 390 34 C 460 40, 510 35, 552 32"
                            fill="none"
                            stroke={surfaceVars.brandSecondary}
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="border-t border-[#2A2B2A] bg-[#191A19] px-4 py-2 text-right text-[11px] text-[#8E908E]">
            {t.sampleNote}
          </div>
        </Reveal>

        {/* 3 Factual Platform Capabilities */}
        <div className="mt-12 grid divide-y divide-[#2A2B2A] border-t border-[#2A2B2A] md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.details.map((item, idx) => (
            <div
              key={item.title}
              className={`py-6 md:py-8 ${
                idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
              }`}
            >
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A3A1]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

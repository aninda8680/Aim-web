"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChartNoAxesCombined, Download, LayoutDashboard, MapPin, Radio, Sprout } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { landingCopy, portalCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";

export function LaunchSaaya() {
  const { locale, hydrated } = usePreferences();
  const t = landingCopy[locale].saaya;
  const p = portalCopy[locale];
  const motionPreference = useReducedMotion();
  const reduced = hydrated && motionPreference;
  const [view, setView] = useState<"overview" | "telemetry">("overview");
  return <section id="saaya-platform" aria-labelledby="saaya-title" className="launch-saaya">
    <div className="launch-saaya-intro"><div><span className="launch-saaya-symbol">S<span>✳</span></span><h2 id="saaya-title">{t.title}</h2></div><p>{t.lead}</p></div>
    <div className="launch-saaya-controls"><div role="tablist" aria-label={t.title}><button type="button" role="tab" aria-selected={view === "overview"} onClick={() => setView("overview")}>{t.viewOverview}</button><button type="button" role="tab" aria-selected={view === "telemetry"} onClick={() => setView("telemetry")}>{t.viewTelemetry}</button></div></div>
    <motion.div className="launch-screen" initial={reduced ? false : { opacity: 0, y: 65, rotateX: 7 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }}>
      <div className="launch-screen-sidebar"><div className="launch-screen-brand"><span className="launch-screen-logo">S</span><strong>SAAYA</strong></div><span className="launch-screen-nav is-on"><LayoutDashboard size={17} /> {t.viewOverview}</span><span className="launch-screen-nav"><Radio size={17} /> {t.viewTelemetry}</span><span className="launch-screen-nav"><MapPin size={17} /> {p.common?.online ?? "Devices"}</span><div className="launch-screen-sidebar-end">Harit Vikas</div></div>
      <div className="launch-screen-main"><div className="launch-screen-top"><span>SAAYA / {view === "overview" ? t.viewOverview : t.viewTelemetry}</span><span className="launch-demo-tag">{t.demoBadge}</span></div>
        <AnimatePresence mode="wait"><motion.div key={view} initial={reduced ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, x: -18 }} transition={{ duration: .25 }} className="launch-screen-content">
          <div className="launch-screen-heading"><div><h3>{view === "overview" ? t.viewOverview : t.viewTelemetry}</h3><p>{t.previewUpdatedRecent}</p></div><span className="launch-screen-export"><Download size={15} /> {t.previewExportLabel}</span></div>
          <div className="launch-screen-metrics"><div><DropletIcon /><span>{p.detail.metrics.moisture}</span><strong>42.5<small>%</small></strong></div><div><Sprout size={20} /><span>{p.detail.metrics.ph}</span><strong>6.85<small>pH</small></strong></div><div><ChartNoAxesCombined size={20} /><span>{p.detail.metrics.ec}</span><strong>1,420<small>µS/cm</small></strong></div></div>
          <div className="launch-screen-chart"><div className="launch-screen-chart-title"><strong>{t.previewChartLabel}</strong><span>06:00 — 22:00</span></div><div className="launch-chart-plot"><span>50%</span><span>35%</span><svg viewBox="0 0 740 200" preserveAspectRatio="none" aria-label={`${p.detail.metrics.moisture}: illustrative demonstration readings from 06:00 to 22:00`} role="img"><path d="M0 40 H740 M0 100 H740 M0 160 H740" stroke="currentColor" opacity=".13" fill="none" /><motion.path d={view === "overview" ? "M0 150 C100 135 135 100 245 108 S390 65 500 75 S620 90 740 55" : "M0 130 C100 100 145 115 245 75 S390 85 500 55 S620 75 740 35"} fill="none" stroke="#006B43" strokeWidth="4" vectorEffect="non-scaling-stroke" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .65 }} /></svg></div><div className="launch-screen-axis"><span>06:00</span><span>14:00</span><span>22:00</span></div></div>
          <div className="launch-screen-bottom"><span><span className="launch-online" /> {t.previewPlotLabels[0]}</span><span>26.4 °C · 92% battery</span></div>
        </motion.div></AnimatePresence>
      </div>
    </motion.div>
    <div className="launch-saaya-outro"><p>{t.sampleNote}</p><Link href="/login">{landingCopy[locale].nav.signIn} <ArrowUpRight size={17} /></Link></div>
  </section>;
}
function DropletIcon() { return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2C7 6.2 4 9 4 12.4a6 6 0 0 0 12 0C16 9 13 6.2 10 2Z" stroke="currentColor" strokeWidth="1.7" /></svg>; }

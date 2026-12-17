"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { landingCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";

export function LaunchHero() {
  const { locale, hydrated } = usePreferences();
  const t = landingCopy[locale].hero;
  const motionPreference = useReducedMotion();
  const reduced = hydrated && motionPreference;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const probeY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 95]);
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -75]);
  const lines = locale === "en" ? ["Meet AIM.", "Soil sensing,", "connected."] : [t.headline];
  return <section id="top" ref={ref} aria-labelledby="hero-title" className="launch-hero">
    <div className="launch-hero-copy">
      <div className="launch-hero-inner">
        <motion.p className="launch-kicker" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .1 }}><span className="launch-pulse" /> AIM × SAAYA <span className="launch-kicker-divider" /> Harit Vikas</motion.p>
        <h1 id="hero-title" className={`launch-title ${locale !== "en" ? "launch-title-indic" : ""}`}>
          {lines.map((line, index) => <span className="launch-line" key={line}><motion.span initial={reduced ? false : { y: "108%" }} animate={{ y: 0 }} transition={{ duration: .75, delay: .13 + index * .1, ease: [0.22, 1, 0.36, 1] }} className={index === 2 ? "launch-accent" : ""}>{line}</motion.span></span>)}
        </h1>
        <motion.p className="launch-description" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .48 }}>{locale === "en" ? "Measure soil conditions directly in the field. Monitor everything through SAAYA." : t.description}</motion.p>
        <motion.div className="launch-actions" initial={reduced ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .62 }}>
          <a href="#aim-hardware" className="launch-button launch-button-lime">{t.exploreAim}<ArrowUpRight size={18} aria-hidden="true" /></a>
          <a href="#saaya-platform" className="launch-button launch-button-ghost">{t.viewSaaya}<ArrowUpRight size={18} aria-hidden="true" /></a>
        </motion.div>
      </div>
      <a className="launch-scroll" href="#aim-hardware"><ArrowDownRight size={18} aria-hidden="true" /><span>{locale === "en" ? "Discover the system" : t.exploreAim}</span></a>
    </div>
    <motion.div className="launch-hero-stage" initial={reduced ? false : { clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }}>
      <motion.span className="launch-stage-word" style={{ y: wordY }} initial={reduced ? false : { opacity: 0, x: -45 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .3 }}>AIM</motion.span>
      <div className="launch-stage-architecture" aria-hidden="true"><span /><span /><span /></div>
      <motion.div className="launch-probe" style={{ y: probeY }} initial={reduced ? false : { opacity: 0, scale: .91 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .22, ease: [0.22, 1, 0.36, 1] }}><Image src="/aim-device.webp" alt={t.probeAlt} fill priority sizes="(max-width: 700px) 80vw, 50vw" className="object-contain" /></motion.div>
      <div className="launch-stage-bottom"><span>AIM</span><span>{t.probeCaption}</span></div>
    </motion.div>
  </section>;
}

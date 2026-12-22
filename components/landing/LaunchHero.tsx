"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import { landingCopy } from "@/lib/i18n";
import { waitlistCopy } from "@/lib/i18n/waitlist";
import { usePreferences } from "@/context/PreferencesContext";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

export function LaunchHero() {
  const { locale, hydrated } = usePreferences();
  const copy = landingCopy[locale];
  const t = copy.hero;
  const waitlist = waitlistCopy[locale];

  const motionPreference = useReducedMotion();
  const reduced = hydrated && Boolean(motionPreference);
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Restrained layered parallax and scroll handoff into the hardware section
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 1, 0.42]);
  const probeScrollY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  // Subtle damped cursor-based product depth on desktop
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawLightX = useMotionValue(0);
  const rawLightY = useMotionValue(0);

  const springConfig = { stiffness: 130, damping: 24, mass: 0.8 };
  const probeX = useSpring(rawPointerX, springConfig);
  const probePointerY = useSpring(rawPointerY, springConfig);
  const probeRotateY = useSpring(rawRotateY, springConfig);
  const probeRotateX = useSpring(rawRotateX, springConfig);
  const lightX = useSpring(rawLightX, springConfig);
  const lightY = useSpring(rawLightY, springConfig);

  useEffect(() => {
    if (reduced) {
      rawPointerX.set(0);
      rawPointerY.set(0);
      rawRotateY.set(0);
      rawRotateX.set(0);
      rawLightX.set(0);
      rawLightY.set(0);
    }
  }, [reduced, rawPointerX, rawPointerY, rawRotateY, rawRotateX, rawLightX, rawLightY]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

    rawPointerX.set(nx * 10);
    rawPointerY.set(ny * 6);
    rawRotateY.set(nx * 3.2);
    rawRotateX.set(-ny * 2.2);
    rawLightX.set(-nx * 14);
    rawLightY.set(-ny * 10);
  };

  const resetPointer = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
    rawRotateY.set(0);
    rawRotateX.set(0);
    rawLightX.set(0);
    rawLightY.set(0);
  };

  const lines = t.headlineLines ?? [t.headline];
  const noMotion = { duration: 0 };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="top"
        ref={ref}
        aria-labelledby="hero-title"
        className="launch-hero"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        {/* Background landscape with restrained scroll parallax */}
        <motion.div
          aria-hidden="true"
          className="hero-bg-layer"
          style={reduced ? undefined : { y: bgY }}
        >
          <Image
            src="/hero-fields-background.png"
            alt=""
            fill
            preload
            quality={90}
            sizes="100vw"
            className="hero-bg-img"
          />
        </motion.div>

        {/* Controlled editorial dark forest overlay preserving horizon & crop row texture */}
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-shell">
          {/* Left editorial column */}
          <motion.div
            className="hero-copy-col"
            style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
          >
            <motion.p
              className="launch-kicker"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduced ? noMotion : { duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
            >
              <a
                href="https://www.harit-vikas.com"
                target="_blank"
                rel="noopener noreferrer"
                className="launch-kicker-link"
              >
                <span className="launch-pulse" aria-hidden="true" />
                <span>{copy.footer.companyGroup}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </motion.p>

            <h1
              id="hero-title"
              className={`launch-title ${locale !== "en" ? "launch-title-indic" : ""}`}
            >
              {locale === "en" ? (
                lines.map((line, index) => (
                  <span key={line} className="launch-line">
                    <motion.span
                      initial={reduced ? false : { y: "108%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={
                        reduced
                          ? noMotion
                          : {
                              duration: 0.78,
                              delay: 0.1 + index * 0.08,
                              ease: EASE_OUT_EXPO,
                            }
                      }
                    >
                      {line}
                    </motion.span>
                  </span>
                ))
              ) : (
                <span className="launch-line">
                  <motion.span
                    initial={reduced ? false : { y: "108%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={reduced ? noMotion : { duration: 0.78, delay: 0.1, ease: EASE_OUT_EXPO }}
                  >
                    {t.headline}
                  </motion.span>
                </span>
              )}
            </h1>

            <motion.p
              className="hero-description"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduced ? noMotion : { duration: 0.6, delay: 0.32, ease: EASE_OUT_EXPO }}
            >
              {t.description} {waitlist.launchStatus}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduced ? noMotion : { duration: 0.56, delay: 0.4, ease: EASE_OUT_EXPO }}
            >
              <a href="#waitlist" className="launch-button launch-button-primary">
                <span>{waitlist.join}</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a href="#aim-platform" className="launch-button launch-button-ghost">
                <span>{t.viewSaaya}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </motion.div>

            {/* Minimal integrated sensor telemetry strip */}
            <motion.div
              className="hero-sensor-strip"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduced ? noMotion : { duration: 0.58, delay: 0.48, ease: EASE_OUT_EXPO }}
            >
              <span className="hero-sensor-caption">{t.sensorStripLabel}</span>
              <ul className="hero-sensor-list" aria-label={t.sensorStripLabel}>
                {t.sensorMetrics.map((metric) => (
                  <li key={metric.label} className="hero-sensor-item">
                    <span className="hero-sensor-name">{metric.label}</span>
                    {metric.unit && (
                      <span className="hero-sensor-unit tabular">{metric.unit}</span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Right dominant product stage */}
          <div className="hero-visual-col">
            <div className="hero-device-stage">
              {/* Subtle atmospheric light scatter behind the hexagonal housing */}
              <motion.div
                aria-hidden="true"
                className="hero-device-ambient"
                style={reduced ? undefined : { x: lightX, y: lightY }}
                initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={reduced ? noMotion : { duration: 1.05, delay: 0.16, ease: EASE_OUT_EXPO }}
              />

              {/* Environmental ground plane shadow */}
              <div className="hero-device-ground" aria-hidden="true" />

              <motion.div
                className="hero-device-frame"
                style={reduced ? undefined : { y: probeScrollY }}
                initial={reduced ? false : { opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={reduced ? noMotion : { duration: 0.92, delay: 0.14, ease: EASE_OUT_EXPO }}
              >
                <motion.div
                  className="hero-device-motion"
                  style={
                    reduced
                      ? undefined
                      : {
                          x: probeX,
                          y: probePointerY,
                          rotateY: probeRotateY,
                          rotateX: probeRotateX,
                        }
                  }
                >
                  {/* Ground contact shadow tightly anchored under the stem tip */}
                  <div className="hero-device-contact" aria-hidden="true" />

                  <Image
                    src="/aim-device.webp"
                    alt={t.probeAlt}
                    fill
                    preload
                    quality={90}
                    sizes="(max-width: 767px) 84vw, (max-width: 1199px) 44vw, 490px"
                    className="hero-device-img object-contain"
                  />

                  {/* Two restrained hardware annotations with thin SVG connector hairlines */}
                  <motion.svg
                    aria-hidden="true"
                    viewBox="0 0 920 1250"
                    className="hero-callout-svg"
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={reduced ? noMotion : { duration: 0.65, delay: 0.56, ease: EASE_OUT_EXPO }}
                  >
                    {/* Dual OLED connector (contrast backing + crisp hairline) */}
                    <polyline
                      points="632,282 695,128 746,128"
                      fill="none"
                      stroke="rgba(8, 23, 16, 0.34)"
                      strokeWidth="2.6"
                      vectorEffect="non-scaling-stroke"
                    />
                    <polyline
                      points="632,282 695,128 746,128"
                      fill="none"
                      stroke="rgba(245, 246, 240, 0.5)"
                      strokeWidth="1.15"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle
                      cx="632"
                      cy="282"
                      r="11"
                      fill="none"
                      stroke="rgba(245, 246, 240, 0.4)"
                      strokeWidth="1.2"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle cx="632" cy="282" r="4.5" fill="#F5F6F0" />

                    {/* Root-zone stem connector */}
                    <line
                      x1="382"
                      y1="910"
                      x2="236"
                      y2="910"
                      stroke="rgba(8, 23, 16, 0.34)"
                      strokeWidth="2.6"
                      vectorEffect="non-scaling-stroke"
                    />
                    <line
                      x1="382"
                      y1="910"
                      x2="236"
                      y2="910"
                      stroke="rgba(245, 246, 240, 0.5)"
                      strokeWidth="1.15"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle
                      cx="382"
                      cy="910"
                      r="11"
                      fill="none"
                      stroke="rgba(245, 246, 240, 0.4)"
                      strokeWidth="1.2"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle cx="382" cy="910" r="4.5" fill="#F5F6F0" />
                  </motion.svg>

                  <motion.div
                    aria-hidden="true"
                    className="hero-callout hero-callout-oled"
                    initial={reduced ? false : { opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={reduced ? noMotion : { duration: 0.55, delay: 0.62, ease: EASE_OUT_EXPO }}
                  >
                    <span className="hero-callout-title">{t.annotations.oled.title}</span>
                    <span className="hero-callout-detail">{t.annotations.oled.detail}</span>
                  </motion.div>

                  <motion.div
                    aria-hidden="true"
                    className="hero-callout hero-callout-stem"
                    initial={reduced ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={reduced ? noMotion : { duration: 0.55, delay: 0.68, ease: EASE_OUT_EXPO }}
                  >
                    <span className="hero-callout-title">{t.annotations.stem.title}</span>
                    <span className="hero-callout-detail">{t.annotations.stem.detail}</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom baseline bar & smooth transition into the hardware section */}
        <motion.div
          className="hero-bottom-bar"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduced ? noMotion : { duration: 0.6, delay: 0.52, ease: EASE_OUT_EXPO }}
        >
          <a className="hero-scroll-link" href="#aim-hardware">
            <ArrowDownRight size={15} aria-hidden="true" />
            <span>{t.discoverLabel}</span>
          </a>
          <span className="hero-stage-index tabular">
            {t.eyebrow} · {t.probeIndex}
          </span>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

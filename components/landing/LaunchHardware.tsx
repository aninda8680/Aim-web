"use client";

import { motion, useReducedMotion } from "motion/react";
import { landingCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

export function LaunchHardware() {
  const { locale, hydrated } = usePreferences();
  const t = landingCopy[locale].hardware;
  const motionPreference = useReducedMotion();
  const reduced = hydrated && motionPreference;
  const isIndic = locale === "bn" || locale === "hi";

  return (
    <section
      id="aim-hardware"
      aria-labelledby="hardware-title"
      className="launch-hardware"
    >
      <div className="hw-min-shell">
        <motion.div
          className="hw-min-head"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <div className="hw-min-head-left">
            <span className="hw-min-kicker">{t.sectionIndex}</span>
            <h2
              id="hardware-title"
              className={isIndic ? "hw-min-title hw-min-title-indic" : "hw-min-title"}
            >
              {t.title}
            </h2>
          </div>
          <p className="hw-min-lead">{t.lead}</p>
        </motion.div>

        <div className="hw-matrix">
          {t.chapters.map((chapter, idx) => (
            <motion.article
              key={chapter.number}
              className="hw-cell"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.48,
                delay: Math.min(idx * 0.06, 0.18),
                ease: EASE_OUT_EXPO,
              }}
            >
              <div className="hw-cell-top">
                <div className="hw-cell-id">
                  <span className="tabular hw-min-num">{chapter.number}</span>
                  <span className="hw-min-zone">{chapter.zoneLabel}</span>
                </div>
                <span className="tabular hw-min-units">{chapter.units}</span>
              </div>

              <h3 className="hw-cell-title">{chapter.title}</h3>
              <p className="hw-cell-desc">{chapter.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

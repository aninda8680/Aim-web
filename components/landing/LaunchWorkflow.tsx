"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Radio, ChartNoAxesCombined } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { landingCopy } from "@/lib/i18n";
import { waitlistCopy } from "@/lib/i18n/waitlist";
import { usePreferences } from "@/context/PreferencesContext";
import { AimDeviceEyes } from "./AimDeviceEyes";
import { WaitlistForm } from "./WaitlistForm";

export function LaunchWorkflow() {
  const { locale, hydrated } = usePreferences();
  const t = landingCopy[locale].workflow;
  const waitlist = waitlistCopy[locale];
  const probeAlt = landingCopy[locale].hero.probeAlt;
  const motionPreference = useReducedMotion();
  const reduced = hydrated && motionPreference;
  const [gazeTarget, setGazeTarget] = useState<"idle" | "cta-top" | "cta-bottom">("idle");

  const labels =
    locale === "en"
      ? ["Field measurements", "Data transmission", "SAAYA", "Insights"]
      : [t.steps[0].title, t.steps[1].title, "SAAYA", t.steps[2].title];

  return (
    <>
      <section id="workflow" aria-labelledby="workflow-title" className="launch-workflow">
        <div className="launch-workflow-head">
          <h2 id="workflow-title">{t.title}</h2>
          <p>
            {locale === "en"
              ? "One connected journey, from the soil to a clearer decision."
              : t.steps[0].description}
          </p>
        </div>
        <div className="launch-flow" role="list">
          <div className="launch-flow-path" aria-hidden="true">
            <motion.div
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          {labels.map((label, index) => (
            <div key={index} className="launch-flow-step" role="listitem">
              <span className="launch-flow-icon">
                {index === 0 ? (
                  <Image src="/aim-device.webp" alt="" width={45} height={60} />
                ) : index === 1 ? (
                  <Radio size={30} />
                ) : index === 2 ? (
                  <strong>S</strong>
                ) : (
                  <ChartNoAxesCombined size={30} />
                )}
              </span>
              <span className="launch-flow-number">0{index + 1}</span>
              <h3>{label}</h3>
              {index < 3 && (
                <ArrowRight className="launch-flow-arrow" size={20} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="waitlist" className="launch-close" aria-labelledby="closing-title">
        <div className="launch-close-copy">
          <span>AIM × SAAYA</span>
          <h2 id="closing-title">{waitlist.title}</h2>
          <p>{waitlist.description}</p>
        </div>

        <div className="launch-close-actions">
          <WaitlistForm />
          <Link
            href="/login"
            onMouseEnter={() => setGazeTarget("cta-top")}
            onMouseLeave={() => setGazeTarget("idle")}
            onFocus={() => setGazeTarget("cta-top")}
            onBlur={() => setGazeTarget("idle")}
          >
            {t.closing.signIn}
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
          <a
            href="https://www.harit-vikas.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setGazeTarget("cta-bottom")}
            onMouseLeave={() => setGazeTarget("idle")}
            onFocus={() => setGazeTarget("cta-bottom")}
            onBlur={() => setGazeTarget("idle")}
          >
            {t.closing.contact}
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>

        <div className="launch-close-device">
          <AimDeviceEyes alt={probeAlt} gazeTarget={gazeTarget} />
        </div>
      </section>
    </>
  );
}

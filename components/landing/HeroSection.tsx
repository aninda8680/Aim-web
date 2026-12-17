"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { landingCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { EASE_OUT_EXPO, ScrollHardwareFrame } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  const { locale } = usePreferences();
  const t = landingCopy[locale].hero;
  const prefersReduced = useReducedMotion();
  const isIndic = locale === "bn" || locale === "hi";

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="border-b border-[var(--border-subtle)] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-[1320px] items-end gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Asymmetric Editorial Column */}
        <div className="min-w-0 lg:col-span-7 lg:pb-2">
          <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[var(--brand-secondary)] uppercase">
            <span className="inline-block h-2 w-2 bg-[var(--brand-accent)]" aria-hidden="true" />
            <span>{t.eyebrow}</span>
          </div>

          <h1
            id="hero-title"
            className={`mt-5 text-[clamp(40px,5.2vw,72px)] font-semibold text-[var(--text-primary)] ${
              isIndic
                ? "leading-[1.24] tracking-[-0.01em]"
                : "leading-[1.02] tracking-[-0.03em]"
            }`}
          >
            {t.headline}
          </h1>

          <p className="mt-6 max-w-xl text-[clamp(16px,1.25vw,19px)] leading-[1.65] text-[var(--text-secondary)]">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#aim-hardware"
              className="inline-flex min-h-12 items-center justify-center rounded-[2px] bg-[var(--brand-primary)] px-6 text-sm font-semibold text-[var(--brand-on-primary)] transition-colors duration-150 hover:bg-[var(--brand-hover)]"
            >
              {t.exploreAim}
            </a>

            <a
              href="#saaya-platform"
              className="inline-flex min-h-12 items-center justify-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
            >
              {t.viewSaaya}
            </a>

            <Link
              href="/login"
              className="inline-flex min-h-12 items-center gap-1.5 px-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              <span>{t.signIn}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* Swiss Technical Specification Strip */}
          <dl className="mt-12 grid gap-6 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
            {t.specs.map((item) => (
              <div key={item.label}>
                <dt className="text-[11px] font-semibold tracking-[0.08em] text-[var(--text-tertiary)] uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Grounded Industrial Plinth */}
        <div className="min-w-0 lg:col-span-5">
          <figure className="m-0">
            <div className="flex min-h-[340px] items-end justify-center overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-6 pt-10 pb-0 sm:min-h-[430px] lg:min-h-[490px]">
              <ScrollHardwareFrame className="w-[215px] sm:w-[255px] lg:w-[275px]">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                >
                  <Image
                    src="/aim-probe-cutout.webp"
                    alt={t.probeAlt}
                    width={900}
                    height={1223}
                    sizes="(max-width: 640px) 215px, (max-width: 1024px) 255px, 275px"
                    className="block h-auto w-full select-none"
                    priority
                  />
                </motion.div>
              </ScrollHardwareFrame>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[var(--border-subtle)] pt-2.5 text-xs text-[var(--text-secondary)]">
              <span>{t.probeCaption}</span>
              <span className="tabular font-semibold text-[var(--text-tertiary)]">
                {t.probeIndex}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { landingCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

export function WorkflowSection() {
  const { locale } = usePreferences();
  const t = landingCopy[locale].workflow;
  const prefersReduced = useReducedMotion();

  return (
    <>
      <section
        id="workflow"
        aria-labelledby="workflow-title"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="text-[11px] font-semibold tracking-[0.14em] text-[var(--brand-secondary)] uppercase">
              {t.sectionIndex}
            </div>
            <h2
              id="workflow-title"
              className="mt-3 text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              {t.title}
            </h2>
          </div>

          {/* Swiss Horizontal Sequence (md+) / Vertical Rule (mobile) */}
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden h-px w-full bg-[var(--border-subtle)] md:block"
            >
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-[var(--brand-secondary)]"
              />
            </div>

            <ol className="grid divide-y divide-[var(--border-subtle)] border-l border-[var(--border-subtle)] pl-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:border-l-0 md:pl-0">
              {t.steps.map((step, idx) => (
                <li
                  key={step.number}
                  className={`py-6 md:py-8 ${
                    idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
                  }`}
                >
                  <div className="tabular text-xs font-bold tracking-wider text-[var(--brand-secondary)]">
                    {step.number}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Split Architectural Conversion Band */}
      <section
        aria-labelledby="closing-title"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-14 sm:py-20"
      >
        <div className="mx-auto grid w-full max-w-[1320px] items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="lg:col-span-7">
            <div className="text-[11px] font-semibold tracking-[0.14em] text-[var(--brand-secondary)] uppercase">
              {t.closing.eyebrow}
            </div>
            <h2
              id="closing-title"
              className="mt-3 text-[clamp(26px,3vw,38px)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              {t.closing.title}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              {t.closing.description}
            </p>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.1em] text-[var(--text-tertiary)] uppercase">
                  {t.closing.existingLabel}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  SAAYA
                </div>
              </div>
              <Link
                href="/login"
                className="inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-[var(--brand-primary)] px-5 text-sm font-semibold text-[var(--brand-on-primary)] transition-colors hover:bg-[var(--brand-hover)]"
              >
                <span>{t.closing.signIn}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.1em] text-[var(--text-tertiary)] uppercase">
                  {t.closing.prospectiveLabel}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  Harit Vikas
                </div>
              </div>
              <a
                href="https://www.harit-vikas.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <span>{t.closing.contact}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function LandingFooter() {
  const { locale } = usePreferences();
  const t = landingCopy[locale].footer;

  return (
    <footer id="support" className="launch-footer bg-[var(--bg-canvas)]">
      <div className="launch-footer-content mx-auto w-full max-w-[1440px] px-5 pt-12 pb-8 sm:px-8 sm:pt-14 sm:pb-10 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
              <Image
                src="/hv-logo.webp"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                AIM <span className="text-[var(--text-tertiary)]">×</span> SAAYA
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.harit-vikas.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.links.contact}
                className="grid h-11 w-11 place-items-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--text-primary)]"
              >
                <Mail size={16} aria-hidden="true" />
              </a>
              <a
                href="https://in.linkedin.com/company/harit-vikas"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--text-primary)]"
              >
                <span aria-hidden="true">in</span>
              </a>
              <div className="pl-1">
                <LanguageSwitcher label={t.languageLabel} align="left" direction="up" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
            <div className="flex flex-col gap-1">
              <h3 className="pb-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                {t.aimGroup}
              </h3>
              <a
                href="#aim-hardware"
                className="inline-flex min-h-11 items-center text-sm text-[var(--text-primary)] hover:text-[var(--brand-secondary)] hover:underline"
              >
                {t.links.hardware}
              </a>
              <a
                href="#specifications"
                className="inline-flex min-h-11 items-center text-sm text-[var(--text-primary)] hover:text-[var(--brand-secondary)] hover:underline"
              >
                {t.links.specs}
              </a>
              <a
                href="#workflow"
                className="inline-flex min-h-11 items-center text-sm text-[var(--text-primary)] hover:text-[var(--brand-secondary)] hover:underline"
              >
                {t.links.workflow}
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="pb-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                {t.saayaGroup}
              </h3>
              <a
                href="#saaya-platform"
                className="inline-flex min-h-11 items-center text-sm text-[var(--text-primary)] hover:text-[var(--brand-secondary)] hover:underline"
              >
                {t.links.saaya}
              </a>
              <Link
                href="/login"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--brand-secondary)] hover:underline"
              >
                {t.links.signIn}
              </Link>
            </div>

            <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
              <h3 className="pb-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                {t.companyGroup}
              </h3>
              <a
                href="https://www.harit-vikas.com/about-us"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-[var(--text-primary)] hover:text-[var(--brand-secondary)] hover:underline"
              >
                {t.links.about}
              </a>
              <a
                href="https://www.harit-vikas.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-[var(--text-primary)] hover:text-[var(--brand-secondary)] hover:underline"
              >
                {t.links.contact}
              </a>
              <a
                href="mailto:info@harit-vikas.com"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
              >
                <Mail size={14} aria-hidden="true" />
                <span>{t.links.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <span>{t.copyright}</span>
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center font-semibold text-[var(--text-primary)] hover:text-[var(--brand-secondary)] hover:underline"
          >
            {t.links.signIn} →
          </Link>
        </div>
      </div>

      {/* Agricultural Field Artwork positioned cleanly below the white text area */}
      <div className="launch-footer-artwork" aria-hidden="true">
        <Image
          src="/rice-fields-footer.webp"
          alt=""
          fill
          sizes="100vw"
          className="launch-footer-artwork-img"
        />
      </div>
    </footer>
  );
}

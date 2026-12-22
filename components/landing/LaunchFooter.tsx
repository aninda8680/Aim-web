"use client";

import Image from "next/image";
import Link from "next/link";
import { landingCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function LaunchFooter() {
  const { locale } = usePreferences();
  const t = landingCopy[locale].footer;

  return (
    <footer id="support" className="field-footer">
      <div className="field-footer-content">
        <div className="field-footer-main">
          <div className="field-footer-brand">
            <Link href="/" className="field-footer-logo" aria-label="AIM by Harit Vikas">
              <Image src="/hv-logo.webp" alt="" width={46} height={46} />
              <Image src="/AIMlogo.png" alt="" width={88} height={34} />
            </Link>
            <p>{t.tagline}</p>
          </div>
          <nav className="field-footer-links" aria-label={t.aimGroup}>
            <a href="#aim-hardware">{t.links.hardware}</a>
            <a href="#specifications">{t.links.specs}</a>
            <a href="#aim-platform">{t.links.saaya}</a>
            <a href="#workflow">{t.links.workflow}</a>
            <a href="https://www.harit-vikas.com/about-us" target="_blank" rel="noopener noreferrer">{t.links.about}</a>
            <a href="https://www.harit-vikas.com/contact" target="_blank" rel="noopener noreferrer">{t.links.contact}</a>
            <Link href="/login">{t.links.signIn}</Link>
          </nav>
        </div>
        <div className="field-footer-bottom">
          <span>{t.copyright}</span>
          <div className="field-footer-meta">
            <a href="mailto:info@harit-vikas.com">{t.links.email}</a>
            <a href="https://in.linkedin.com/company/harit-vikas" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <LanguageSwitcher label={t.languageLabel} align="right" direction="up" />
          </div>
        </div>
      </div>

      <div className="field-footer-image" aria-hidden="true">
        <Image src="/rice-fields-footer.webp" alt="" fill sizes="100vw" className="field-footer-art" />
      </div>
    </footer>
  );
}

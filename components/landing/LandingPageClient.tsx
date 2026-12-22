"use client";

import { useEffect, useState } from "react";
import { landingCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { LandingNavbar } from "./LandingNavbar";
import { LaunchHero } from "./LaunchHero";
import { LaunchHardware } from "./LaunchHardware";
import { SensorSpecSection } from "./SensorSpecSection";
import { LaunchSaaya } from "./LaunchSaaya";
import { LaunchWorkflow } from "./LaunchWorkflow";
import { LaunchFooter } from "./LaunchFooter";

const ALL_OBSERVED_SECTIONS = [
  "top",
  "aim-hardware",
  "specifications",
  "saaya-platform",
  "workflow",
  "waitlist",
  "support",
];

const NAV_TRACKED_SECTIONS = new Set([
  "aim-hardware",
  "specifications",
  "saaya-platform",
  "workflow",
]);

export function LandingPageClient() {
  const { locale } = usePreferences();
  const skipLabel = landingCopy[locale].nav.skipToContent;
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((previous) => previous ? y > 4 : y > 24);
      if (y < 140) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionElements = ALL_OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries
                .filter((e) => e.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
              if (!visible?.target?.id) return;
              if (NAV_TRACKED_SECTIONS.has(visible.target.id)) {
                setActiveSection(visible.target.id);
              } else {
                setActiveSection("");
              }
            },
            { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
          )
        : null;

    sectionElements.forEach((el) => observer?.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="launch-landing min-h-screen overflow-x-clip">
      <a href="#main-content" className="skip-link">
        {skipLabel}
      </a>
      <LandingNavbar activeSection={activeSection} scrolled={scrolled} />
      <main id="main-content" tabIndex={-1}>
        <LaunchHero />
        <LaunchHardware />
        <SensorSpecSection />
        <LaunchSaaya />
        <LaunchWorkflow />
      </main>
      <LaunchFooter />
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu } from "lucide-react";
import { portalCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface TopNavbarProps {
  onOpenMobileSidebar: () => void;
  userEmail?: string | null;
  displayName?: string;
}

export default function TopNavbar({
  onOpenMobileSidebar,
  userEmail,
  displayName,
}: TopNavbarProps) {
  const pathname = usePathname();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.shell;

  const segments = pathname.split("/").filter(Boolean);

  const getLabel = (seg: string, idx: number) => {
    if (seg === "dashboard" && idx === 0) return t.overview;
    if (seg === "devices") return t.devices;
    if (seg === "customers") return t.customers;
    if (seg === "waitlist") return t.waitlist;
    if (seg === "account") return t.account;
    return decodeURIComponent(seg);
  };

  const initial = (displayName || userEmail || "U").charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 px-4 backdrop-blur-sm sm:px-8">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] md:hidden"
          aria-label={t.openMenu}
        >
          <Menu size={18} />
        </button>

        <nav
          aria-label={t.breadcrumbLabel}
          className="flex min-w-0 items-center gap-1.5 text-sm font-medium"
        >
          <Link
            href="/dashboard"
            className="shrink-0 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            SAAYA
          </Link>
          {segments.length > 0 && (
            <ChevronRight
              size={14}
              className="shrink-0 text-[var(--border-strong)]"
              aria-hidden="true"
            />
          )}

          {segments.map((seg, idx) => {
            const isLast = idx === segments.length - 1;
            const pathUrl = `/${segments.slice(0, idx + 1).join("/")}`;
            const label = getLabel(seg, idx);

            return (
              <div key={pathUrl} className="flex min-w-0 items-center gap-1.5">
                {isLast ? (
                  <span className="truncate font-semibold text-[var(--text-primary)]">
                    {label}
                  </span>
                ) : (
                  <>
                    <Link
                      href={pathUrl}
                      className="truncate text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      {label}
                    </Link>
                    <ChevronRight
                      size={14}
                      className="shrink-0 text-[var(--border-strong)]"
                      aria-hidden="true"
                    />
                  </>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <LanguageSwitcher label={copy.common.language} compact />
        <Link
          href="/dashboard/account"
          aria-label={`${t.accountMenuLabel}${userEmail ? ` (${userEmail})` : ""}`}
          title={userEmail || t.account}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] transition-colors"
        >
          {initial}
        </Link>
      </div>
    </header>
  );
}

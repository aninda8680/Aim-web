"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Download, RefreshCw, Search, ShieldAlert } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy } from "@/lib/i18n";
import { freshness, toDate } from "@/lib/presentation";
import { downloadCsv } from "@/app/dashboard/devices/[id]/exportUtils";
import { Button, DataTable, EmptyState, Input } from "@/components/ui/Primitives";
import { DeviceCardSkeleton } from "@/components/ui/Skeleton";
import {
  WaitlistDeleteButton,
  useWaitlistDeleteControls,
} from "@/components/WaitlistDeleteControls";

function escapeCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export default function WaitlistPage() {
  const { isAdmin, waitlist, waitlistError, devicesLoading, refreshDevices } = useAuth();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.waitlist;

  const [search, setSearch] = useState("");
  const { requestDelete, dialog } = useWaitlistDeleteControls();

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return waitlist;
    return waitlist.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.email.toLowerCase().includes(q)
    );
  }, [waitlist, search]);

  if (!devicesLoading && !isAdmin) {
    return (
      <div className="page-shell flex min-h-[70vh] items-center justify-center">
        <div className="panel w-full max-w-md space-y-4 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--offline-bg)] text-[var(--offline-text)]">
            <ShieldAlert size={24} />
          </div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            {t.accessDeniedTitle}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">{t.accessDeniedBody}</p>
          <Link
            href="/dashboard"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[var(--brand-primary)] px-4 text-sm font-semibold text-[var(--brand-on-primary)] hover:bg-[var(--brand-hover)]"
          >
            {t.backToDashboard}
          </Link>
        </div>
      </div>
    );
  }

  const formatJoined = (iso: string | null) => {
    const d = toDate(iso);
    return d ? d.toLocaleString() : "—";
  };

  const handleExportCsv = () => {
    if (rows.length === 0) return;
    const headers = ["Name", "Email", "Joined At"];
    const lines = rows.map((entry) =>
      [
        escapeCsvCell(entry.name || ""),
        escapeCsvCell(entry.email),
        escapeCsvCell(entry.joinedAt || ""),
      ].join(",")
    );
    downloadCsv("aim-waitlist.csv", [headers.join(","), ...lines].join("\n"));
  };

  return (
    <div className="page-shell space-y-6">
      <div className="page-heading">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">
            {t.subtitle} · {t.totalCount(waitlist.length)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button onClick={handleExportCsv} disabled={devicesLoading || rows.length === 0}>
            <Download size={16} aria-hidden="true" />
            <span>{t.exportCsv}</span>
          </Button>
          <Button onClick={() => refreshDevices()} disabled={devicesLoading}>
            <RefreshCw size={16} className={devicesLoading ? "animate-spin" : ""} />
            <span>{devicesLoading ? copy.common.refreshing : copy.common.refresh}</span>
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="search-field relative block w-full sm:max-w-xs">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-3.5 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <span className="sr-only">{t.searchLabel}</span>
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
          />
        </label>
      </div>

      {devicesLoading ? (
        <div className="grid gap-3 md:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <DeviceCardSkeleton key={i} />
          ))}
        </div>
      ) : waitlistError ? (
        <EmptyState
          title={t.loadErrorTitle}
          description={t.loadErrorDesc}
          action={<Button onClick={() => refreshDevices()}>{copy.common.retry}</Button>}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          title={waitlist.length === 0 ? t.noEntriesTitle : t.noMatchesTitle}
          description={waitlist.length === 0 ? t.noEntriesDesc : t.noMatchesDesc}
          action={
            waitlist.length > 0 ? (
              <Button onClick={() => setSearch("")}>{t.clearFilters}</Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <div className="panel hidden overflow-hidden md:block">
            <DataTable>
              <thead>
                <tr>
                  <th>{t.columns.name}</th>
                  <th>{t.columns.email}</th>
                  <th>{t.columns.joined}</th>
                  <th className="w-16 text-right">{t.columns.actions}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((entry) => (
                  <tr key={entry.id}>
                    <td className="font-semibold text-[var(--text-primary)]">
                      {entry.name || t.unnamed}
                    </td>
                    <td className="text-sm text-[var(--text-secondary)]">{entry.email}</td>
                    <td className="text-sm text-[var(--text-secondary)]">
                      <span>{formatJoined(entry.joinedAt)}</span>
                      <span className="ml-2 text-xs text-[var(--text-tertiary)]">
                        ({freshness(entry.joinedAt, locale).label})
                      </span>
                    </td>
                    <td className="text-right">
                      <WaitlistDeleteButton entry={entry} onSelect={requestDelete} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </DataTable>
          </div>

          <div className="space-y-3 md:hidden">
            {rows.map((entry) => (
              <div key={entry.id} className="panel space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <strong className="block truncate text-base font-bold text-[var(--text-primary)]">
                      {entry.name || t.unnamed}
                    </strong>
                    <div className="break-all text-sm text-[var(--text-secondary)]">
                      {entry.email}
                    </div>
                  </div>
                  <WaitlistDeleteButton entry={entry} onSelect={requestDelete} />
                </div>
                <div className="border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--text-secondary)]">
                  {t.columns.joined}: {formatJoined(entry.joinedAt)}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {dialog}
    </div>
  );
}

"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, RefreshCw, Search } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy } from "@/lib/i18n";
import {
  BatteryBar,
  Button,
  DataTable,
  EmptyState,
  Input,
  StatusDot,
} from "@/components/ui/Primitives";
import { DeviceCardSkeleton } from "@/components/ui/Skeleton";
import { freshness, reading, toDate } from "@/lib/presentation";

type Filter = "all" | "online" | "offline";
type Sort = "id" | "owner" | "status" | "battery" | "lastSeen";

function DevicesContent() {
  const { isAdmin, devices, devicesLoading, devicesError, refreshDevices } = useAuth();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.devices;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get("q") ?? "";
  const rawFilter = searchParams.get("status");
  const initialFilter: Filter =
    rawFilter === "online" || rawFilter === "offline" ? rawFilter : "all";
  const rawSort = searchParams.get("sort");
  const initialSort: Sort =
    rawSort === "owner" || rawSort === "status" || rawSort === "battery" || rawSort === "lastSeen"
      ? rawSort
      : "id";
  const initialDesc = searchParams.get("dir") === "desc";

  const [search, setSearch] = useState(initialSearch);
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const [sort, setSort] = useState<Sort>(initialSort);
  const [desc, setDesc] = useState(initialDesc);
  const [, setClockTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setClockTick((n) => n + 1), 30000);
    return () => window.clearInterval(id);
  }, []);

  const syncUrl = useCallback(
    (nextSearch: string, nextFilter: Filter, nextSort: Sort, nextDesc: boolean) => {
      const params = new URLSearchParams();
      if (nextSearch.trim()) params.set("q", nextSearch.trim());
      if (nextFilter !== "all") params.set("status", nextFilter);
      if (nextSort !== "id") params.set("sort", nextSort);
      if (nextDesc) params.set("dir", "desc");
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const counts = {
    all: devices.length,
    online: devices.filter((d) => d.status === "online").length,
    offline: devices.filter((d) => d.status === "offline").length,
  };

  const rows = useMemo(
    () => {
      const q = search.trim().toLowerCase();
      return devices
        .filter((d) => {
          const matchesQuery =
            d.id.toLowerCase().includes(q) ||
            (isAdmin &&
              Boolean(
                d.ownerName?.toLowerCase().includes(q) ||
                  d.ownerEmail?.toLowerCase().includes(q) ||
                  d.owner?.toLowerCase().includes(q)
              ));
          return matchesQuery && (filter === "all" || d.status === filter);
        })
        .sort((a, b) => {
          let n = 0;
          if (sort === "id") n = a.id.localeCompare(b.id);
          if (sort === "owner") {
            const ao = a.ownerName || a.ownerEmail || a.owner || "";
            const bo = b.ownerName || b.ownerEmail || b.owner || "";
            n = ao.localeCompare(bo);
          }
          if (sort === "status") n = a.status.localeCompare(b.status);
          if (sort === "battery") n = (a.battery ?? -1) - (b.battery ?? -1);
          if (sort === "lastSeen")
            n = (toDate(a.lastSeen)?.getTime() ?? 0) - (toDate(b.lastSeen)?.getTime() ?? 0);
          return desc ? -n : n;
        });
    },
    [devices, isAdmin, search, filter, sort, desc]
  );

  const changeSort = (key: Sort) => {
    const nextDesc = sort === key ? !desc : false;
    setSort(key);
    setDesc(nextDesc);
    syncUrl(search, filter, key, nextDesc);
  };

  const changeFilter = (next: Filter) => {
    setFilter(next);
    syncUrl(search, next, sort, desc);
  };

  const changeSearch = (val: string) => {
    setSearch(val);
    syncUrl(val, filter, sort, desc);
  };

  const clearFilters = () => {
    setSearch("");
    setFilter("all");
    setSort("id");
    setDesc(false);
    router.replace(pathname, { scroll: false });
  };

  const statusLabels = {
    online: copy.common.online,
    offline: copy.common.offline,
    warning: copy.common.warning,
  };

  return (
    <div className="page-shell space-y-6">
      <div className="page-heading">
        <div>
          <h1 className="page-title">{isAdmin ? t.adminTitle : t.title}</h1>
          <p className="page-subtitle">{isAdmin ? t.adminSubtitle : t.subtitle}</p>
        </div>
        <Button onClick={() => refreshDevices()} disabled={devicesLoading}>
          <RefreshCw size={16} className={devicesLoading ? "animate-spin" : ""} />
          <span>{devicesLoading ? copy.common.refreshing : copy.common.refresh}</span>
        </Button>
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
            onChange={(e) => changeSearch(e.target.value)}
            placeholder={isAdmin ? t.adminSearchPlaceholder : t.searchPlaceholder}
          />
        </label>

        <div
          className="inline-flex overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          role="group"
          aria-label={t.filterLabel}
        >
          {(["all", "online", "offline"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => changeFilter(key)}
              className={`min-h-11 px-3.5 text-sm font-medium transition-colors ${
                filter === key
                  ? "bg-[var(--brand-primary)] text-[var(--brand-on-primary)]"
                  : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              {t.filters[key]} <span className="mono ml-1 opacity-85">{counts[key]}</span>
            </button>
          ))}
        </div>
      </div>

      {devicesLoading ? (
        <div className="grid gap-3 md:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <DeviceCardSkeleton key={i} />
          ))}
        </div>
      ) : devicesError ? (
        <EmptyState
          title={t.loadErrorTitle}
          description={t.loadErrorDesc}
          action={<Button onClick={refreshDevices}>{copy.common.retry}</Button>}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          title={devices.length === 0 ? t.noDevicesTitle : t.noMatchesTitle}
          description={
            devices.length === 0
              ? isAdmin
                ? t.adminNoDevicesDesc
                : t.noDevicesDesc
              : t.noMatchesDesc
          }
          action={
            devices.length > 0 ? (
              <Button onClick={clearFilters}>{t.clearFilters}</Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <div className="panel hidden overflow-hidden md:block">
            <DataTable>
              <thead>
                <tr>
                  {(
                    [
                      ["id", t.columns.id],
                      ...(isAdmin ? ([["owner", t.columns.owner]] as const) : []),
                      ["status", t.columns.status],
                      ["battery", t.columns.battery],
                      ["readings", t.columns.telemetry],
                      ["lastSeen", t.columns.heartbeat],
                      ["open", t.columns.open],
                    ] as const
                  ).map(([key, label]) => (
                    <th key={key}>
                      {key === "readings" || key === "open" ? (
                        label
                      ) : (
                        <button
                          type="button"
                          onClick={() => changeSort(key as Sort)}
                          className="inline-flex min-h-10 items-center gap-1 text-left hover:text-[var(--text-primary)]"
                          aria-label={t.sortBy(label)}
                        >
                          {label}
                          {sort === key ? (desc ? " ↓" : " ↑") : ""}
                        </button>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((d) => {
                  const telemetryAge = freshness(d.live?.updatedAt ?? d.lastSeen, locale);
                  const heartbeatAge = freshness(d.lastSeen, locale);
                  return (
                    <tr key={d.id}>
                      <td className="mono font-semibold">
                        <Link
                          href={`/dashboard/devices/${encodeURIComponent(d.id)}`}
                          className="text-[var(--brand-secondary)] hover:underline"
                        >
                          {d.id}
                        </Link>
                      </td>
                      {isAdmin && (
                        <td>
                          {d.ownerName || d.ownerEmail || d.owner ? (
                            <div className="min-w-0">
                              <span className="block truncate text-sm font-medium text-[var(--text-primary)]">
                                {d.ownerName || d.ownerEmail || d.owner}
                              </span>
                              {d.ownerEmail && d.ownerName !== d.ownerEmail && (
                                <span className="block truncate text-xs text-[var(--text-secondary)]">
                                  {d.ownerEmail}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs text-[var(--text-secondary)]">
                              {t.unassigned}
                            </span>
                          )}
                        </td>
                      )}
                      <td>
                        <StatusDot status={d.status} labels={statusLabels} />
                      </td>
                      <td>
                        <BatteryBar value={d.battery} />
                      </td>
                      <td className="mono text-xs">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {reading(d.live?.temperature, "°C")} / {reading(d.live?.moisture, "%")}
                        </span>
                        <span className="block font-sans text-xs text-[var(--text-secondary)]">
                          {t.telemetryUpdated}: {telemetryAge.label}
                          {telemetryAge.stale ? ` · ${copy.common.stale}` : ""}
                        </span>
                      </td>
                      <td className="text-sm text-[var(--text-secondary)]">
                        {heartbeatAge.label}
                      </td>
                      <td>
                        <Link
                          href={`/dashboard/devices/${encodeURIComponent(d.id)}`}
                          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[var(--brand-secondary)] hover:underline"
                        >
                          <span>{copy.common.open}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </DataTable>
          </div>

          <div className="space-y-3 md:hidden">
            {rows.map((d) => {
              const telemetryAge = freshness(d.live?.updatedAt ?? d.lastSeen, locale);
              const heartbeatAge = freshness(d.lastSeen, locale);
              return (
                <Link
                  key={d.id}
                  href={`/dashboard/devices/${encodeURIComponent(d.id)}`}
                  className="panel block p-4 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="mono text-base font-bold">{d.id}</strong>
                    <StatusDot status={d.status} labels={statusLabels} />
                  </div>
                  {isAdmin && (
                    <div className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      {t.columns.owner}:{" "}
                      <span className="font-medium text-[var(--text-primary)]">
                        {d.ownerName || d.ownerEmail || d.owner || t.unassigned}
                      </span>
                    </div>
                  )}
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">{t.columns.battery}</span>
                    <BatteryBar value={d.battery} />
                  </div>
                  <div className="mt-2 mono text-sm font-semibold">
                    {reading(d.live?.temperature, "°C")} / {reading(d.live?.moisture, "%")}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-xs text-[var(--text-secondary)]">
                    <span>
                      {t.telemetryUpdated}: {telemetryAge.label} · {t.lastHeartbeat}:{" "}
                      {heartbeatAge.label}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--brand-secondary)]">
                      {copy.common.open}
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default function MyDevicesPage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell space-y-4">
          <DeviceCardSkeleton />
          <DeviceCardSkeleton />
        </div>
      }
    >
      <DevicesContent />
    </Suspense>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { RefreshCw, Search, ShieldAlert } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy } from "@/lib/i18n";
import { toDate } from "@/lib/presentation";
import { extractDeviceIds, getCustomerDisplayName } from "@/lib/userDevices";
import { Button, DataTable, EmptyState, Input, StatusDot } from "@/components/ui/Primitives";
import { DeviceCardSkeleton } from "@/components/ui/Skeleton";

type Filter = "all" | "assigned" | "unassigned";

export default function CustomersPage() {
  const { isAdmin, customers, devices, devicesLoading, refreshDevices } = useAuth();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.customers;

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  // Map both explicit customer.devices and reverse devices.owner links per customer
  const deviceIdsByCustomer = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const c of customers) {
      const ids = new Set<string>(extractDeviceIds(c.devices));
      for (const d of devices) {
        if (d.owner && (d.owner === c.id || (c.uid && d.owner === c.uid))) {
          ids.add(d.id);
        }
      }
      map.set(c.id, Array.from(ids).sort((a, b) => a.localeCompare(b)));
    }
    return map;
  }, [customers, devices]);

  const counts = useMemo(() => {
    let assigned = 0;
    let unassigned = 0;
    for (const c of customers) {
      const ids = deviceIdsByCustomer.get(c.id) ?? [];
      if (ids.length > 0) assigned++;
      else unassigned++;
    }
    return { all: customers.length, assigned, unassigned };
  }, [customers, deviceIdsByCustomer]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      const ids = deviceIdsByCustomer.get(c.id) ?? [];
      const matchesFilter =
        filter === "all" ||
        (filter === "assigned" && ids.length > 0) ||
        (filter === "unassigned" && ids.length === 0);
      if (!matchesFilter) return false;
      if (!q) return true;
      const name = getCustomerDisplayName(c, c.email).toLowerCase();
      const email = (c.email || "").toLowerCase();
      const uid = (c.uid || "").toLowerCase();
      return (
        name.includes(q) ||
        email.includes(q) ||
        c.id.toLowerCase().includes(q) ||
        uid.includes(q) ||
        ids.some((id) => id.toLowerCase().includes(q))
      );
    });
  }, [customers, deviceIdsByCustomer, filter, search]);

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

  const statusLabels = {
    online: t.activeStatus,
    offline: t.inactiveStatus,
    warning: copy.common.warning,
  };

  const formatJoined = (c: (typeof customers)[number]) => {
    const d = toDate(c.createdAt);
    return d ? d.toLocaleDateString() : "—";
  };

  return (
    <div className="page-shell space-y-6">
      <div className="page-heading">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">{t.subtitle}</p>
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
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
          />
        </label>

        <div
          className="inline-flex overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          role="group"
          aria-label={t.filterLabel}
        >
          {(["all", "assigned", "unassigned"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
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
      ) : rows.length === 0 ? (
        <EmptyState
          title={customers.length === 0 ? t.noCustomersTitle : t.noMatchesTitle}
          description={customers.length === 0 ? t.noCustomersDesc : t.noMatchesDesc}
          action={
            customers.length > 0 ? (
              <Button
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
              >
                {t.clearFilters}
              </Button>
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
                  <th>{t.columns.devices}</th>
                  <th>{t.columns.status}</th>
                  <th>{t.columns.joined}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => {
                  const name = getCustomerDisplayName(c, c.email);
                  const ids = deviceIdsByCustomer.get(c.id) ?? [];
                  const isInactive = c.status?.toLowerCase() === "inactive";
                  return (
                    <tr key={c.id}>
                      <td>
                        <div className="font-semibold text-[var(--text-primary)]">{name}</div>
                        <div className="mono text-xs text-[var(--text-secondary)]">{c.id}</div>
                      </td>
                      <td className="text-sm text-[var(--text-secondary)]">
                        {c.email || "—"}
                      </td>
                      <td>
                        {ids.length === 0 ? (
                          <span className="text-xs text-[var(--text-secondary)]">
                            {t.noDevicesAssigned}
                          </span>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {ids.map((devId) => (
                              <Link
                                key={devId}
                                href={`/dashboard/devices/${encodeURIComponent(devId)}`}
                                className="mono rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--brand-secondary)] hover:border-[var(--border-strong)]"
                              >
                                {devId}
                              </Link>
                            ))}
                          </div>
                        )}
                      </td>
                      <td>
                        <StatusDot
                          status={isInactive ? "offline" : "online"}
                          labels={statusLabels}
                        />
                      </td>
                      <td className="text-sm text-[var(--text-secondary)]">
                        {formatJoined(c)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </DataTable>
          </div>

          <div className="space-y-3 md:hidden">
            {rows.map((c) => {
              const name = getCustomerDisplayName(c, c.email);
              const ids = deviceIdsByCustomer.get(c.id) ?? [];
              const isInactive = c.status?.toLowerCase() === "inactive";
              return (
                <div key={c.id} className="panel space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <strong className="block truncate text-base font-bold text-[var(--text-primary)]">
                        {name}
                      </strong>
                      <span className="block truncate text-xs text-[var(--text-secondary)]">
                        {c.email || c.id}
                      </span>
                    </div>
                    <StatusDot
                      status={isInactive ? "offline" : "online"}
                      labels={statusLabels}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {ids.length === 0 ? (
                      <span className="text-xs text-[var(--text-secondary)]">
                        {t.devicesCount(0)}
                      </span>
                    ) : (
                      ids.map((devId) => (
                        <Link
                          key={devId}
                          href={`/dashboard/devices/${encodeURIComponent(devId)}`}
                          className="mono rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--brand-secondary)]"
                        >
                          {devId}
                        </Link>
                      ))
                    )}
                  </div>
                  <div className="border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--text-secondary)]">
                    {t.columns.joined}: {formatJoined(c)}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

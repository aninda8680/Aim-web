"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BatteryLow,
  CheckCircle2,
  CircleCheck,
  CloudOff,
  Droplets,
  Mail,
  RadioTower,
  RefreshCw,
  Thermometer,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy } from "@/lib/i18n";
import { BatteryBar, Button, EmptyState, StatusDot } from "@/components/ui/Primitives";
import { DeviceCardSkeleton, MetricSkeleton } from "@/components/ui/Skeleton";
import { freshness, reading } from "@/lib/presentation";
import { extractDeviceIds, getCustomerDisplayName } from "@/lib/userDevices";
import {
  WaitlistDeleteButton,
  useWaitlistDeleteControls,
} from "@/components/WaitlistDeleteControls";

export default function DashboardOverviewPage() {
  const {
    isAdmin,
    customer,
    customers,
    waitlist,
    waitlistError,
    devices,
    devicesLoading,
    devicesError,
    refreshDevices,
  } = useAuth();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.overview;

  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);
  const [, setClockTick] = useState(0);
  const { requestDelete: requestWaitlistDelete, dialog: waitlistDeleteDialog } =
    useWaitlistDeleteControls();

  useEffect(() => {
    const id = window.setInterval(() => setClockTick((n) => n + 1), 30000);
    return () => window.clearInterval(id);
  }, []);

  const online = devices.filter((d) => d.status === "online").length;
  const offline = devices.filter((d) => d.status === "offline").length;
  const lowBattery = devices.filter((d) => d.battery !== undefined && d.battery < 20).length;
  const needsAttention = devices.filter(
    (d) => d.status === "offline" || (d.battery !== undefined && d.battery < 20)
  ).length;

  const sorted = [...devices].sort(
    (a, b) =>
      (a.status === "offline" ? 0 : a.battery !== undefined && a.battery < 20 ? 1 : 2) -
      (b.status === "offline" ? 0 : b.battery !== undefined && b.battery < 20 ? 1 : 2)
  );

  const refresh = async () => {
    await refreshDevices();
    setLastRefreshed(new Date());
  };

  const statusHeading = devicesError
    ? t.statusUnavailable
    : devicesLoading
      ? t.statusChecking
      : devices.length === 0
        ? t.statusNoDevices
        : needsAttention > 0
          ? t.statusAttention(needsAttention)
          : isAdmin
            ? t.adminStatusAllOnline
            : t.statusAllOnline;

  const statusDetail = devicesError
    ? t.statusUnavailableDetail
    : devicesLoading
      ? t.statusCheckingDetail
      : devices.length === 0
        ? isAdmin
          ? t.adminStatusNoDevicesDetail
          : t.statusNoDevicesDetail
        : t.statusSummaryCounts(online, offline, lowBattery);

  const hasWarning = Boolean(devicesError || needsAttention > 0);
  const isHealthy = !devicesError && !devicesLoading && devices.length > 0 && needsAttention === 0;

  const metrics = [
    {
      key: "total",
      label: t.metrics.total.label,
      value: devices.length,
      icon: RadioTower,
      note: isAdmin ? t.metrics.total.adminNote(customers.length) : t.metrics.total.note,
      href: "/dashboard/devices?status=all",
      accentClass: "text-[var(--text-primary)]",
      dotColor: "var(--border-strong)",
    },
    {
      key: "online",
      label: t.metrics.online.label,
      value: online,
      icon: CircleCheck,
      note: t.metrics.online.note,
      href: "/dashboard/devices?status=online",
      accentClass: "text-[var(--online-text)]",
      dotColor: "var(--online-text)",
    },
    {
      key: "offline",
      label: t.metrics.offline.label,
      value: offline,
      icon: CloudOff,
      note: t.metrics.offline.note,
      href: "/dashboard/devices?status=offline",
      accentClass: offline > 0 ? "text-[var(--offline-text)]" : "text-[var(--text-secondary)]",
      dotColor: offline > 0 ? "var(--offline-text)" : "var(--border-strong)",
    },
    {
      key: "lowBattery",
      label: t.metrics.lowBattery.label,
      value: lowBattery,
      icon: BatteryLow,
      note: t.metrics.lowBattery.note,
      href: "/dashboard/devices?sort=battery&dir=asc",
      accentClass: lowBattery > 0 ? "text-[var(--warning-text)]" : "text-[var(--text-secondary)]",
      dotColor: lowBattery > 0 ? "var(--warning-text)" : "var(--border-strong)",
    },
  ];

  const visibleDevices = sorted.slice(0, 5);
  const visibleCustomers = customers.slice(0, 5);
  const visibleWaitlist = waitlist.slice(0, 5);

  return (
    <div className="page-shell space-y-8">
      <div className="page-heading">
        <div>
          <div className="text-[11px] font-bold tracking-[0.15em] text-[var(--brand-secondary)] uppercase">
            {isAdmin ? t.adminEyebrow : t.eyebrow}
          </div>
          <h1 className="page-title mt-2">{t.title}</h1>
          <p className="page-subtitle">{isAdmin ? t.adminSubtitle : t.subtitle}</p>
        </div>

        <Button onClick={refresh} disabled={devicesLoading}>
          <RefreshCw size={16} className={devicesLoading ? "animate-spin" : ""} />
          <span>{devicesLoading ? copy.common.refreshing : t.refreshData}</span>
        </Button>
      </div>

      {/* Operational Health Banner (renders statusHeading & statusDetail) */}
      <section
        aria-live="polite"
        className={`flex flex-col justify-between gap-4 rounded-lg border p-5 sm:flex-row sm:items-center ${
          hasWarning
            ? "border-[var(--warning-border)] bg-[var(--warning-bg)]"
            : isHealthy
              ? "border-[var(--brand-border)] bg-[var(--brand-subtle)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        }`}
      >
        <div className="flex items-start gap-3.5">
          <span
            className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
              hasWarning
                ? "bg-[var(--bg-surface)]/80 text-[var(--warning-text)]"
                : isHealthy
                  ? "bg-[var(--bg-surface)]/80 text-[var(--online-text)]"
                  : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
            }`}
          >
            {hasWarning ? (
              <AlertTriangle size={18} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={18} aria-hidden="true" />
            )}
          </span>
          <div>
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              {statusHeading}
            </h2>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{statusDetail}</p>
          </div>
        </div>

        {devices.length > 0 && (
          <Link
            href={offline > 0 ? "/dashboard/devices?status=offline" : "/dashboard/devices"}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
          >
            <span>{needsAttention > 0 ? t.inspectAttention : t.viewAllDevices}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </section>

      {/* Network Health Metrics */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-[0.15em] text-[var(--brand-secondary)] uppercase">
              {t.healthSectionEyebrow}
            </span>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-[var(--text-primary)]">
              {t.healthSectionTitle}
            </h2>
          </div>
          <span className="text-xs text-[var(--text-secondary)]">
            {t.updatedLabel}{" "}
            {lastRefreshed ? freshness(lastRefreshed, locale).label : t.onPageLoad}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {metrics.map(({ key, label, value, icon: Icon, note, href, accentClass, dotColor }) =>
            devicesLoading ? (
              <MetricSkeleton key={key} />
            ) : (
              <Link
                key={key}
                href={href}
                className="panel group flex min-h-[156px] flex-col justify-between p-5 transition-all hover:border-[var(--border-strong)]"
              >
                <div className="flex items-start justify-between gap-2 text-xs font-semibold text-[var(--text-secondary)] sm:text-sm">
                  <span>{label}</span>
                  <Icon size={19} strokeWidth={1.75} className={accentClass} aria-hidden="true" />
                </div>
                <div className="tabular my-3 text-3xl font-semibold leading-none tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  {value}
                </div>
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: dotColor }}
                    />
                    {note}
                  </span>
                  <ArrowRight
                    size={13}
                    className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            )
          )}
        </div>
      </section>

      {/* Device Activity List */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold tracking-[0.15em] text-[var(--brand-secondary)] uppercase">
              {isAdmin ? t.adminDevicesEyebrow : t.devicesEyebrow}
            </span>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-[var(--text-primary)]">
              {t.devicesTitle}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{t.devicesSubtitle}</p>
          </div>

          <div className="flex items-center gap-4">
            {devices.length > visibleDevices.length && (
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                {t.showingCount(visibleDevices.length, devices.length)}
              </span>
            )}
            {devices.length > 0 && (
              <Link
                href="/dashboard/devices"
                className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[var(--brand-secondary)] hover:underline"
              >
                <span>{t.viewAllDevices}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {devicesLoading ? (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <DeviceCardSkeleton key={i} />
            ))}
          </div>
        ) : devicesError ? (
          <EmptyState
            title={t.loadErrorTitle}
            description={t.loadErrorDesc}
            action={<Button onClick={refresh}>{copy.common.retry}</Button>}
          />
        ) : devices.length === 0 ? (
          <EmptyState
            title={t.emptyTitle}
            description={
              isAdmin
                ? t.emptyAdminDesc
                : customer
                  ? t.emptyCustomerDesc
                  : t.emptyNoCustomerDesc
            }
          />
        ) : (
          <div className="panel overflow-hidden">
            <ul className="divide-y divide-[var(--border-subtle)]">
              {visibleDevices.map((device) => {
                const age = freshness(device.live?.updatedAt ?? device.lastSeen, locale);
                const ownerLabel =
                  device.ownerName || device.ownerEmail || device.owner || t.unassignedCustomer;
                return (
                  <li key={device.id}>
                    <Link
                      href={`/dashboard/devices/${encodeURIComponent(device.id)}`}
                      className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-subtle)] sm:grid-cols-[minmax(160px,2fr)_1fr_1fr_1fr_auto]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--brand-subtle)] text-[var(--brand-secondary)]">
                          <RadioTower size={18} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <strong className="mono block truncate text-sm font-semibold text-[var(--text-primary)]">
                            {device.id}
                          </strong>
                          <small className="block truncate text-xs text-[var(--text-secondary)]">
                            {t.updatedPrefix} {age.label}
                            {age.stale ? ` · ${copy.common.stale}` : ""}
                            {isAdmin ? ` · ${ownerLabel}` : ""}
                          </small>
                        </span>
                      </div>

                      <div className="flex items-center gap-4 sm:contents">
                        <span className="inline-flex items-center gap-1.5 text-sm tabular text-[var(--text-primary)]">
                          <Thermometer size={15} className="text-[var(--text-secondary)]" aria-hidden="true" />
                          {reading(device.live?.temperature, "°C")}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm tabular text-[var(--text-primary)]">
                          <Droplets size={15} className="text-[var(--text-secondary)]" aria-hidden="true" />
                          {reading(device.live?.moisture, "%")}
                        </span>
                        <span>
                          <BatteryBar value={device.battery} />
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <StatusDot
                          status={device.status}
                          labels={{
                            online: copy.common.online,
                            offline: copy.common.offline,
                            warning: copy.common.warning,
                          }}
                        />
                        <ArrowRight size={15} className="text-[var(--text-secondary)]" aria-hidden="true" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      {isAdmin && !devicesLoading && customers.length > 0 && (
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold tracking-[0.15em] text-[var(--brand-secondary)] uppercase">
                {t.customersEyebrow}
              </span>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                {t.customersTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {t.customersSubtitle(customers.length)}
              </p>
            </div>

            <Link
              href="/dashboard/customers"
              className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[var(--brand-secondary)] hover:underline"
            >
              <span>{t.viewAllCustomers}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="panel overflow-hidden">
            <ul className="divide-y divide-[var(--border-subtle)]">
              {visibleCustomers.map((c) => {
                const name = getCustomerDisplayName(c, c.email);
                const linkedIds = extractDeviceIds(c.devices);
                return (
                  <li
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                        <Users size={16} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <strong className="block truncate text-sm font-semibold text-[var(--text-primary)]">
                          {name}
                        </strong>
                        <small className="block truncate text-xs text-[var(--text-secondary)]">
                          {c.email || c.id}
                        </small>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {linkedIds.length === 0 ? (
                        <span className="text-xs text-[var(--text-secondary)]">
                          {t.devicesCountLabel(0)}
                        </span>
                      ) : (
                        linkedIds.map((devId) => (
                          <Link
                            key={devId}
                            href={`/dashboard/devices/${encodeURIComponent(devId)}`}
                            className="mono rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--brand-secondary)] hover:border-[var(--border-strong)]"
                          >
                            {devId}
                          </Link>
                        ))
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {isAdmin && !devicesLoading && (
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold tracking-[0.15em] text-[var(--brand-secondary)] uppercase">
                {t.waitlistEyebrow}
              </span>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                {t.waitlistTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {t.waitlistSubtitle(waitlist.length)}
              </p>
            </div>

            <Link
              href="/dashboard/waitlist"
              className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[var(--brand-secondary)] hover:underline"
            >
              <span>{t.viewAllWaitlist}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {waitlistError ? (
            <EmptyState title={t.waitlistTitle} description={t.waitlistErrorDesc} />
          ) : visibleWaitlist.length === 0 ? (
            <EmptyState title={t.waitlistEmptyTitle} description={t.waitlistEmptyDesc} />
          ) : (
            <div className="panel overflow-hidden">
              <ul className="divide-y divide-[var(--border-subtle)]">
                {visibleWaitlist.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                        <Mail size={16} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <strong className="block truncate text-sm font-semibold text-[var(--text-primary)]">
                          {entry.name || t.unnamedSignup}
                        </strong>
                        <small className="block truncate text-xs text-[var(--text-secondary)]">
                          {entry.email}
                        </small>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[var(--text-secondary)]">
                        {freshness(entry.joinedAt, locale).label}
                      </span>
                      <WaitlistDeleteButton
                        entry={entry}
                        onSelect={requestWaitlistDelete}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {waitlistDeleteDialog}
    </div>
  );
}

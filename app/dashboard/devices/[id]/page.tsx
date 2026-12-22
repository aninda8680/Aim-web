"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import {
  AlertTriangle,
  ArrowLeft,
  Battery,
  Clock,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FlaskConical,
  Leaf,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Thermometer,
  Droplets,
  UserRound,
  Zap,
} from "lucide-react";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy, type MetricKey } from "@/lib/i18n";
import { TimestampValue, verifyDeviceOwnership } from "@/lib/userDevices";
import { freshness, toDate } from "@/lib/presentation";
import {
  Button,
  MetricTile,
  Modal,
  StatusDot,
  Tabs,
  Toast,
} from "@/components/ui/Primitives";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  DailySummaryExportRow,
  exportCustomReadings,
  exportDailySummariesCsv,
} from "./exportUtils";

const SingleDayLineChart = dynamic(
  () => import("./DeviceCharts").then((m) => m.SingleDayLineChart),
  {
    ssr: false,
    loading: () => <Skeleton className="h-80 w-full" />,
  }
);

const SummaryBarChart = dynamic(
  () => import("./DeviceCharts").then((m) => m.SummaryBarChart),
  {
    ssr: false,
    loading: () => <Skeleton className="h-36 w-full" />,
  }
);

function todayIsoDate(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function fmt(v: number | undefined, digits = 1, unit = "") {
  return v !== undefined && v !== null && !Number.isNaN(Number(v))
    ? `${Number(v).toFixed(digits)}${unit}`
    : "—";
}

function fmtTs(ts: TimestampValue) {
  if (!ts) return "—";
  try {
    if (typeof ts === "object" && "toDate" in ts && ts.toDate) {
      return ts.toDate().toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
    return String(ts);
  } catch {
    return String(ts);
  }
}

interface TelemetryFields {
  temperature?: number;
  moisture?: number;
  ph?: number;
  ec?: number;
  n?: number;
  p?: number;
  k?: number;
  battery?: number;
  latitude?: number;
  longitude?: number;
  status?: string;
  updatedAt?: TimestampValue;
  lastOnlineAt?: TimestampValue;
}

interface ReadingDoc extends TelemetryFields {
  id: string;
  ts?: { toDate: () => Date; toMillis: () => number };
}

interface SummaryDoc extends DailySummaryExportRow {
  id: string;
}

interface MonthlyGraphDoc {
  id: string;
  days?: Record<string, unknown>;
}

interface YearlyGraphDoc {
  id: string;
  months?: Record<string, unknown>;
}

export default function UserDeviceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = decodeURIComponent(String(params?.id || ""));
  const { user, isAdmin, devices, loading: authLoading } = useAuth();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.detail;

  const [authCheck, setAuthCheck] = useState<{ id: string; allowed: boolean } | null>(null);
  const authorized = authCheck?.id === id ? authCheck.allowed : null;

  const [device, setDevice] = useState<{ id: string; status?: string } | null>(null);
  const [liveLatest, setLiveLatest] = useState<TelemetryFields | null>(null);
  const [statusDoc, setStatusDoc] = useState<TelemetryFields | null>(null);
  const [dailySums, setDailySums] = useState<SummaryDoc[]>([]);
  const [monthlySums, setMonthlySums] = useState<SummaryDoc[]>([]);
  const [summariesLoaded, setSummariesLoaded] = useState(false);
  const [monthlyGraph, setMonthlyGraph] = useState<MonthlyGraphDoc | null>(null);
  const [yearlyGraph, setYearlyGraph] = useState<YearlyGraphDoc | null>(null);
  const [listenerError, setListenerError] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  // Separate chart date & full-day chart readings from raw table filter/limit!
  const [chartDate, setChartDate] = useState<string>(todayIsoDate);
  const [chartReadings, setChartReadings] = useState<ReadingDoc[]>([]);
  const [loadedChartKey, setLoadedChartKey] = useState<string | null>(null);

  const [tableDate, setTableDate] = useState<string>(todayIsoDate);
  const [readingsLimit, setReadingsLimit] = useState<number>(50);
  const [tableReadings, setTableReadings] = useState<ReadingDoc[]>([]);
  const [loadedTableKey, setLoadedTableKey] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<"charts" | "readings" | "summaries">("charts");
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>("temperature");

  const [exportOpen, setExportOpen] = useState(false);
  const [exportType, setExportType] = useState<"specific" | "range" | "all">("specific");
  const [exportStart, setExportStart] = useState<string>(todayIsoDate);
  const [exportEnd, setExportEnd] = useState<string>(todayIsoDate);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: "info" | "error" }>({
    message: "",
    tone: "info",
  });

  // 1. Verify ownership strictly before subscribing
  useEffect(() => {
    if (authLoading || !user || !id) return;
    let cancelled = false;
    verifyDeviceOwnership(user, id).then((isOwner) => {
      if (!cancelled) setAuthCheck({ id, allowed: isOwner });
    });
    return () => {
      cancelled = true;
    };
  }, [user, authLoading, id]);

  // 2. Subscribe to device telemetry & summaries when authorized
  useEffect(() => {
    if (!authorized || !id) return;
    const unsubs: (() => void)[] = [];
    const onErr = (err: unknown) => {
      console.error("Telemetry listener error:", err);
      setListenerError(true);
    };

    unsubs.push(
      onSnapshot(
        doc(db, "devices", id),
        (snap) => {
          setDevice(snap.exists() ? { id: snap.id, ...snap.data() } : { id });
        },
        onErr
      )
    );

    unsubs.push(
      onSnapshot(
        doc(db, "devices", id, "live", "latest"),
        (snap) => {
          if (snap.exists()) setLiveLatest(snap.data());
        },
        onErr
      )
    );

    unsubs.push(
      onSnapshot(
        doc(db, "devices", id, "status", "current"),
        async (snap) => {
          if (snap.exists()) {
            setStatusDoc(snap.data());
          } else {
            try {
              const fallback = await getDoc(doc(db, "devices", id, "live", "status"));
              if (fallback.exists()) setStatusDoc(fallback.data());
            } catch {}
          }
        },
        onErr
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, "devices", id, "dailySummaries"),
        (snap) => {
          const all = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as SummaryDoc[];
          all.sort((a, b) => b.id.localeCompare(a.id));
          setDailySums(all.slice(0, 14));
          setSummariesLoaded(true);
        },
        (err) => {
          onErr(err);
          setSummariesLoaded(true);
        }
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, "devices", id, "monthlySummaries"),
        (snap) => {
          const all = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as SummaryDoc[];
          all.sort((a, b) => b.id.localeCompare(a.id));
          setMonthlySums(all.slice(0, 6));
          setSummariesLoaded(true);
        },
        (err) => {
          onErr(err);
          setSummariesLoaded(true);
        }
      )
    );

    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    unsubs.push(
      onSnapshot(
        doc(db, "devices", id, "monthly", monthKey),
        (snap) => {
          if (snap.exists()) setMonthlyGraph({ id: snap.id, ...snap.data() });
        },
        onErr
      )
    );

    const yearKey = String(now.getFullYear());
    unsubs.push(
      onSnapshot(
        doc(db, "devices", id, "yearly", yearKey),
        (snap) => {
          if (snap.exists()) setYearlyGraph({ id: snap.id, ...snap.data() });
        },
        onErr
      )
    );

    return () => unsubs.forEach((u) => u());
  }, [authorized, id, reloadNonce]);

  // 3. Dedicated full-day bounded chart query (independent from table limit & "All Dates")
  const currentChartKey = `${id}:${chartDate}:${reloadNonce}`;
  const isLoadingChart = authorized === true && loadedChartKey !== currentChartKey;

  useEffect(() => {
    if (!authorized || !id || !chartDate) return;
    const start = new Date(`${chartDate}T00:00:00`);
    const end = new Date(`${chartDate}T23:59:59.999`);
    const q = query(
      collection(db, "devices", id, "readings"),
      where("ts", ">=", start),
      where("ts", "<=", end),
      orderBy("ts", "asc"),
      limit(2000)
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        setChartReadings(snap.docs.map((d) => ({ id: d.id, ...d.data() })) as ReadingDoc[]);
        setLoadedChartKey(currentChartKey);
      },
      (err) => {
        console.error("Chart readings query error:", err);
        setListenerError(true);
        setLoadedChartKey(currentChartKey);
      }
    );

    return () => unsub();
  }, [authorized, id, chartDate, currentChartKey]);

  // 4. Paginated/limited Raw Readings query
  const currentTableKey = `${id}:${tableDate}:${readingsLimit}:${reloadNonce}`;
  const isLoadingTable = authorized === true && loadedTableKey !== currentTableKey;

  useEffect(() => {
    if (!authorized || !id) return;
    let q;
    if (!tableDate) {
      q = query(
        collection(db, "devices", id, "readings"),
        orderBy("ts", "desc"),
        limit(readingsLimit)
      );
    } else {
      const start = new Date(`${tableDate}T00:00:00`);
      const end = new Date(`${tableDate}T23:59:59.999`);
      q = query(
        collection(db, "devices", id, "readings"),
        where("ts", ">=", start),
        where("ts", "<=", end),
        orderBy("ts", "desc"),
        limit(readingsLimit)
      );
    }

    const unsub = onSnapshot(
      q,
      (snap) => {
        setTableReadings(snap.docs.map((d) => ({ id: d.id, ...d.data() })) as ReadingDoc[]);
        setLoadedTableKey(currentTableKey);
      },
      (err) => {
        console.error("Raw readings query error:", err);
        setListenerError(true);
        setLoadedTableKey(currentTableKey);
      }
    );

    return () => unsub();
  }, [authorized, id, tableDate, readingsLimit, currentTableKey]);

  const singleDayChartData = useMemo(() => {
    if (!chartDate || chartReadings.length === 0) return [];
    const data: { time: string; value: number }[] = [];
    chartReadings.forEach((r) => {
      if (!r.ts) return;
      try {
        const d = r.ts.toDate();
        const timeStr = `${String(d.getHours()).padStart(2, "0")}:${String(
          d.getMinutes()
        ).padStart(2, "0")}`;
        if (r[selectedMetric] !== undefined && !Number.isNaN(Number(r[selectedMetric]))) {
          data.push({ time: timeStr, value: Number(r[selectedMetric]) });
        }
      } catch {}
    });
    return data;
  }, [chartReadings, chartDate, selectedMetric]);

  const metricOptions: { key: MetricKey; label: string; unit: string; decimals: number }[] = [
    { key: "temperature", label: t.metrics.temperature, unit: "°C", decimals: 1 },
    { key: "moisture", label: t.metrics.moisture, unit: "%", decimals: 1 },
    { key: "ph", label: t.metrics.ph, unit: "pH", decimals: 2 },
    { key: "ec", label: t.metrics.ec, unit: "µS/cm", decimals: 0 },
    { key: "n", label: t.metrics.n, unit: "mg/kg", decimals: 0 },
    { key: "p", label: t.metrics.p, unit: "mg/kg", decimals: 0 },
    { key: "k", label: t.metrics.k, unit: "mg/kg", decimals: 0 },
  ];

  if (authorized === null) {
    return (
      <div className="page-shell space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-36 w-full" />
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="mx-auto mt-12 max-w-xl p-6">
        <div className="panel space-y-4 p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--offline-bg)] text-[var(--offline-text)]">
            <ShieldAlert size={24} />
          </div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            {t.accessDeniedTitle}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {t.accessDeniedBody(id)}
          </p>
          <Button variant="primary" onClick={() => router.push("/dashboard")}>
            <ArrowLeft size={16} />
            <span>{t.backToDashboard}</span>
          </Button>
        </div>
      </div>
    );
  }

  const live = liveLatest ?? statusDoc ?? {};
  const battery = live.battery ?? statusDoc?.battery;
  const lastOnline = statusDoc?.lastOnlineAt ?? live.updatedAt;
  const st = String(device?.status || statusDoc?.status || "offline").toLowerCase();
  const isOnline = st === "online";

  const monthlyDays: Record<string, number> = {};
  if (monthlyGraph?.days) {
    Object.entries(monthlyGraph.days).forEach(([k, v]) => {
      monthlyDays[k] = Number(v) || 0;
    });
  }

  const yearlyMonths: Record<string, number> = {};
  if (yearlyGraph?.months) {
    Object.entries(yearlyGraph.months).forEach(([k, v]) => {
      yearlyMonths[k] = Number(v) || 0;
    });
  }

  const activeMetricMeta =
    metricOptions.find((m) => m.key === selectedMetric) || metricOptions[0];

  const trendFor = (key: MetricKey) => {
    const latestTime = toDate(liveLatest?.updatedAt);
    const orderedDesc =
      tableReadings.length >= 2 ? tableReadings : [...chartReadings].reverse();
    const readingTime = orderedDesc[0]?.ts?.toDate();
    if (
      !latestTime ||
      !readingTime ||
      Math.abs(latestTime.getTime() - readingTime.getTime()) > 15 * 60 * 1000
    ) {
      return undefined;
    }
    const current = liveLatest?.[key];
    const previous = orderedDesc[1]?.[key];
    if (
      current === undefined ||
      previous === undefined ||
      !Number.isFinite(Number(current)) ||
      !Number.isFinite(Number(previous))
    ) {
      return undefined;
    }
    const delta = Number(current) - Number(previous);
    return `${delta > 0 ? "↑" : delta < 0 ? "↓" : "→"} ${Math.abs(delta).toFixed(
      key === "ph" ? 2 : 1
    )} ${t.vsPrevious}`;
  };

  const latestAge = freshness(live.updatedAt ?? lastOnline, locale);
  const deviceSummary = devices.find((d) => d.id === id);
  const ownerDisplay =
    deviceSummary?.ownerName || deviceSummary?.ownerEmail || deviceSummary?.owner;
  const hasCoordinates = live.latitude !== undefined && live.longitude !== undefined;
  const mapUrl = hasCoordinates
    ? `https://www.google.com/maps?q=${Number(live.latitude)},${Number(live.longitude)}`
    : "";

  return (
    <div className="page-shell space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <Link
            href="/dashboard/devices"
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{t.backToDevices}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="mono text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[30px]">
              {id}
            </h1>
            <StatusDot
              status={isOnline ? "online" : "offline"}
              labels={{
                online: copy.common.online,
                offline: copy.common.offline,
                warning: copy.common.warning,
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            {isAdmin && ownerDisplay && (
              <span className="inline-flex items-center gap-1.5">
                <UserRound size={13} aria-hidden="true" />
                {t.assignedCustomer}:{" "}
                <strong className="font-semibold text-[var(--text-primary)]">
                  {ownerDisplay}
                </strong>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} aria-hidden="true" />
              {t.lastSeen}: {freshness(lastOnline, locale).label}
            </span>
            {hasCoordinates && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mono inline-flex items-center gap-1.5 font-semibold text-[var(--brand-secondary)] hover:underline"
              >
                <MapPin size={13} aria-hidden="true" />
                <span>
                  {Number(live.latitude).toFixed(4)}, {Number(live.longitude).toFixed(4)}
                </span>
                <span className="font-sans">({t.openMap})</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Button variant="primary" onClick={() => setExportOpen(true)}>
            <Download size={16} aria-hidden="true" />
            <span>{t.exportCsv}</span>
          </Button>
        </div>
      </div>

      {/* Listener Error or Stale Banner */}
      {listenerError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--warning-border)] bg-[var(--warning-bg)] px-4 py-3 text-sm text-[var(--warning-text)]"
        >
          <span className="inline-flex items-center gap-2 font-medium">
            <AlertTriangle size={16} aria-hidden="true" />
            {t.listenerWarning}
          </span>
          <Button
            onClick={() => {
              setListenerError(false);
              setReloadNonce((n) => n + 1);
            }}
            className="!min-h-9 !px-3 text-xs"
          >
            <RefreshCw size={14} />
            <span>{copy.common.retry}</span>
          </Button>
        </div>
      )}

      {latestAge.stale && (
        <div className="stale-banner" role="status">
          {t.staleBanner(latestAge.label)}
        </div>
      )}

      {/* 8 Live Telemetry Metric Tiles */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MetricTile
          label={t.metrics.temperature}
          value={live.temperature}
          unit="°C"
          trend={trendFor("temperature")}
          freshness={`${t.updatedPrefix} ${latestAge.label}`}
          icon={<Thermometer size={17} aria-hidden="true" />}
        />
        <MetricTile
          label={t.metrics.moisture}
          value={live.moisture}
          unit="%"
          trend={trendFor("moisture")}
          freshness={`${t.updatedPrefix} ${latestAge.label}`}
          icon={<Droplets size={17} aria-hidden="true" />}
        />
        <MetricTile
          label={t.metrics.ph}
          value={live.ph}
          unit="pH"
          trend={trendFor("ph")}
          freshness={`${t.updatedPrefix} ${latestAge.label}`}
          icon={<FlaskConical size={17} aria-hidden="true" />}
        />
        <MetricTile
          label={t.metrics.ec}
          value={live.ec}
          unit="µS/cm"
          trend={trendFor("ec")}
          freshness={`${t.updatedPrefix} ${latestAge.label}`}
          icon={<Zap size={17} aria-hidden="true" />}
        />
        <MetricTile
          label={t.metrics.n}
          value={live.n}
          unit="mg/kg"
          trend={trendFor("n")}
          freshness={`${t.updatedPrefix} ${latestAge.label}`}
          icon={<Leaf size={17} aria-hidden="true" />}
        />
        <MetricTile
          label={t.metrics.p}
          value={live.p}
          unit="mg/kg"
          trend={trendFor("p")}
          freshness={`${t.updatedPrefix} ${latestAge.label}`}
          icon={<Leaf size={17} aria-hidden="true" />}
        />
        <MetricTile
          label={t.metrics.k}
          value={live.k}
          unit="mg/kg"
          trend={trendFor("k")}
          freshness={`${t.updatedPrefix} ${latestAge.label}`}
          icon={<Leaf size={17} aria-hidden="true" />}
        />
        <MetricTile
          label={t.metrics.battery}
          value={battery}
          unit="%"
          freshness={`${t.updatedPrefix} ${latestAge.label}`}
          icon={<Battery size={17} aria-hidden="true" />}
        />
      </div>

      {/* Accessible Tabs */}
      <Tabs
        ariaLabel={t.tabs.ariaLabel}
        value={activeTab}
        onChange={setActiveTab}
        tabs={[
          { key: "charts", label: t.tabs.charts },
          { key: "readings", label: t.tabs.readings },
          { key: "summaries", label: t.tabs.summaries },
        ]}
      />

      {/* Tab 1: Charts & Trends */}
      {activeTab === "charts" && (
        <div
          id="tabpanel-charts"
          role="tabpanel"
          aria-labelledby="tab-charts"
          className="space-y-6"
        >
          <div className="panel space-y-4 p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  {t.charts.dailyTitle}
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t.charts.dailyDesc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  aria-label={t.charts.dateLabel}
                  value={chartDate}
                  onChange={(e) => {
                    if (e.target.value) setChartDate(e.target.value);
                  }}
                  className="control mono text-xs"
                />
                <select
                  aria-label={t.charts.metricLabel}
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value as MetricKey)}
                  className="control text-xs font-semibold"
                >
                  {metricOptions.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.label} ({m.unit})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {isLoadingChart ? (
              <Skeleton className="h-80 w-full" />
            ) : (
              <SingleDayLineChart
                data={singleDayChartData}
                label={activeMetricMeta.label}
                unit={activeMetricMeta.unit}
                decimals={activeMetricMeta.decimals}
                emptyMessage={t.charts.noPoints}
                ariaLabel={t.charts.chartAria(activeMetricMeta.label, activeMetricMeta.unit)}
              />
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="panel p-5">
              <SummaryBarChart
                data={monthlyDays}
                title={t.charts.monthlyTitle(monthlyGraph?.id || t.charts.currentMonth)}
                subtitle={t.charts.summaryAxisNote}
                keyPrefix={t.charts.dayPrefix}
                emptyLabel={t.charts.noSummaryData}
              />
            </div>
            <div className="panel p-5">
              <SummaryBarChart
                data={yearlyMonths}
                title={t.charts.yearlyTitle(yearlyGraph?.id || t.charts.currentYear)}
                subtitle={t.charts.summaryAxisNote}
                keyPrefix={t.charts.monthPrefix}
                emptyLabel={t.charts.noSummaryData}
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Raw Readings */}
      {activeTab === "readings" && (
        <div
          id="tabpanel-readings"
          role="tabpanel"
          aria-labelledby="tab-readings"
          className="panel space-y-4 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              {t.readings.title}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="date"
                aria-label={t.readings.dateLabel}
                value={tableDate}
                onChange={(e) => setTableDate(e.target.value)}
                className="control mono text-xs"
              />
              <Button
                onClick={() => setTableDate("")}
                className="!px-3 text-xs"
              >
                {t.readings.allDates}
              </Button>
              <select
                aria-label={t.readings.limitLabel}
                value={readingsLimit}
                onChange={(e) => setReadingsLimit(Number(e.target.value))}
                className="control text-xs font-semibold"
              >
                <option value={25}>{t.readings.rowsOption(25)}</option>
                <option value={50}>{t.readings.rowsOption(50)}</option>
                <option value={100}>{t.readings.rowsOption(100)}</option>
                <option value={250}>{t.readings.rowsOption(250)}</option>
              </select>
            </div>
          </div>

          {isLoadingTable ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table mono text-xs">
                <thead>
                  <tr>
                    <th>{t.readings.columns.timestamp}</th>
                    <th>{t.readings.columns.temp}</th>
                    <th>{t.readings.columns.moisture}</th>
                    <th>{t.readings.columns.ph}</th>
                    <th>{t.readings.columns.ec}</th>
                    <th>{t.readings.columns.npk}</th>
                    <th>{t.readings.columns.battery}</th>
                  </tr>
                </thead>
                <tbody>
                  {tableReadings.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-10 text-center font-sans text-sm text-[var(--text-secondary)]"
                      >
                        {t.readings.empty}
                      </td>
                    </tr>
                  ) : (
                    tableReadings.map((r) => (
                      <tr key={r.id}>
                        <td>{fmtTs(r.ts)}</td>
                        <td>{fmt(r.temperature, 1, "°C")}</td>
                        <td>{fmt(r.moisture, 1, "%")}</td>
                        <td>{fmt(r.ph, 2)}</td>
                        <td>{fmt(r.ec, 0)}</td>
                        <td>
                          {fmt(r.n, 0)} / {fmt(r.p, 0)} / {fmt(r.k, 0)}
                        </td>
                        <td>{r.battery !== undefined ? `${r.battery}%` : "—"}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Daily & Monthly Summaries */}
      {activeTab === "summaries" && (
        <div
          id="tabpanel-summaries"
          role="tabpanel"
          aria-labelledby="tab-summaries"
          className="space-y-6"
        >
          <div className="panel space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                {t.summaries.dailyTitle}
              </h2>
              <Button
                onClick={() => {
                  exportDailySummariesCsv(dailySums, id, (message) =>
                    setToast({ message, tone: "error" })
                  );
                  if (dailySums.length) {
                    setToast({ message: t.summaries.dailyDownloaded, tone: "info" });
                  }
                }}
                className="text-xs"
              >
                <FileSpreadsheet size={15} aria-hidden="true" />
                <span>{t.summaries.exportDailyCsv}</span>
              </Button>
            </div>

            {!summariesLoaded ? (
              <div className="space-y-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="data-table mono text-xs">
                  <thead>
                    <tr>
                      <th>{t.summaries.columns.date}</th>
                      <th>{t.summaries.columns.temp}</th>
                      <th>{t.summaries.columns.moisture}</th>
                      <th>{t.summaries.columns.ph}</th>
                      <th>{t.summaries.columns.ec}</th>
                      <th>{t.summaries.columns.npk}</th>
                      <th>{t.summaries.columns.readings}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dailySums.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-10 text-center font-sans text-sm text-[var(--text-secondary)]"
                        >
                          {t.summaries.noDaily}
                        </td>
                      </tr>
                    ) : (
                      dailySums.map((ds) => (
                        <tr key={ds.id}>
                          <td className="font-semibold">{ds.id}</td>
                          <td>{fmt(ds.avg?.temperature, 1, "°C")}</td>
                          <td>{fmt(ds.avg?.moisture, 1, "%")}</td>
                          <td>{fmt(ds.avg?.ph, 2)}</td>
                          <td>{fmt(ds.avg?.ec, 0)}</td>
                          <td>
                            {fmt(ds.avg?.n, 0)} / {fmt(ds.avg?.p, 0)} / {fmt(ds.avg?.k, 0)}
                          </td>
                          <td>{ds.count ?? "—"}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="panel space-y-4 p-5">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              {t.summaries.monthlyTitle}
            </h2>

            {!summariesLoaded ? (
              <div className="space-y-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="data-table mono text-xs">
                  <thead>
                    <tr>
                      <th>{t.summaries.columns.month}</th>
                      <th>{t.summaries.columns.temp}</th>
                      <th>{t.summaries.columns.moisture}</th>
                      <th>{t.summaries.columns.ph}</th>
                      <th>{t.summaries.columns.ec}</th>
                      <th>{t.summaries.columns.npk}</th>
                      <th>{t.summaries.columns.readings}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlySums.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-10 text-center font-sans text-sm text-[var(--text-secondary)]"
                        >
                          {t.summaries.noMonthly}
                        </td>
                      </tr>
                    ) : (
                      monthlySums.map((ms) => (
                        <tr key={ms.id}>
                          <td className="font-semibold">{ms.id}</td>
                          <td>{fmt(ms.avg?.temperature, 1, "°C")}</td>
                          <td>{fmt(ms.avg?.moisture, 1, "%")}</td>
                          <td>{fmt(ms.avg?.ph, 2)}</td>
                          <td>{fmt(ms.avg?.ec, 0)}</td>
                          <td>
                            {fmt(ms.avg?.n, 0)} / {fmt(ms.avg?.p, 0)} / {fmt(ms.avg?.k, 0)}
                          </td>
                          <td>{ms.count ?? "—"}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Accessible Export Modal */}
      <Modal
        open={exportOpen}
        title={t.exportModal.title}
        onClose={() => setExportOpen(false)}
        closeLabel={copy.common.close}
      >
        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ["specific", t.exportModal.specific],
                ["range", t.exportModal.range],
                ["all", t.exportModal.all],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={exportType === key}
                onClick={() => setExportType(key)}
                className={`min-h-11 rounded-xl border px-2 text-xs font-semibold transition-colors ${
                  exportType === key
                    ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-on-primary)]"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {exportType !== "all" && (
            <div className="grid gap-3">
              <div>
                <label
                  htmlFor="export-start-date"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {exportType === "specific"
                    ? t.exportModal.dateLabel
                    : t.exportModal.startDateLabel}
                </label>
                <input
                  id="export-start-date"
                  type="date"
                  value={exportStart}
                  onChange={(e) => setExportStart(e.target.value)}
                  className="control mono w-full text-xs"
                />
              </div>

              {exportType === "range" && (
                <div>
                  <label
                    htmlFor="export-end-date"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    {t.exportModal.endDateLabel}
                  </label>
                  <input
                    id="export-end-date"
                    type="date"
                    value={exportEnd}
                    onChange={(e) => setExportEnd(e.target.value)}
                    className="control mono w-full text-xs"
                  />
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => setExportOpen(false)}>{copy.common.cancel}</Button>
            <Button
              variant="primary"
              disabled={exporting}
              onClick={() =>
                exportCustomReadings(id, exportType, exportStart, exportEnd, {
                  onStart: () => setExporting(true),
                  onSuccess: () => {
                    setExportOpen(false);
                    setToast({ message: t.exportModal.successToast, tone: "info" });
                  },
                  onError: (err) =>
                    setToast({
                      message:
                        err instanceof Error ? err.message : t.exportModal.errorToast,
                      tone: "error",
                    }),
                  onEnd: () => setExporting(false),
                })
              }
            >
              {exporting ? t.exportModal.exporting : t.exportModal.download}
            </Button>
          </div>
        </div>
      </Modal>

      <Toast
        message={toast.message}
        tone={toast.tone}
        onClose={() => setToast({ message: "", tone: "info" })}
      />
    </div>
  );
}

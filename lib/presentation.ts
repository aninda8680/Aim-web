import { portalCopy, type Locale } from "./i18n";
import type { TimestampValue } from "./userDevices";

export function toDate(value: TimestampValue): Date | null {
  if (!value) return null;
  const date =
    value instanceof Date
      ? value
      : typeof value === "object" && "toDate" in value && value.toDate
        ? value.toDate()
        : new Date(value as string | number);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function freshness(
  value: TimestampValue,
  locale: Locale = "en"
): { label: string; stale: boolean } {
  const copy = portalCopy[locale].common;
  const date = toDate(value);
  if (!date) return { label: copy.unknown, stale: true };
  const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  const label =
    minutes < 1
      ? copy.justNow
      : minutes < 60
        ? copy.minAgo(minutes)
        : minutes < 1440
          ? copy.hrAgo(Math.floor(minutes / 60))
          : copy.dAgo(Math.floor(minutes / 1440));
  return { label, stale: minutes > 15 };
}

export function reading(value: number | undefined, unit: string): string {
  return value === undefined || !Number.isFinite(Number(value))
    ? "—"
    : `${Number(value).toFixed(unit === "pH" ? 2 : 1)} ${unit}`;
}

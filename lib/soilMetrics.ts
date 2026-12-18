import type { MetricKey } from "@/lib/i18n";

export const METRIC_KEYS: MetricKey[] = ["moisture", "temperature", "ph", "ec", "n", "p", "k"];

export const METRIC_BOUNDS: Record<MetricKey, { min: number; max: number }> = {
  moisture: { min: 35, max: 50 },
  temperature: { min: 20, max: 32 },
  ph: { min: 6.0, max: 7.5 },
  ec: { min: 1200, max: 1600 },
  n: { min: 50, max: 80 },
  p: { min: 30, max: 55 },
  k: { min: 65, max: 95 },
};

export interface PointCoord {
  x: number;
  y: number;
}

/** Map a numeric telemetry series into bounded SVG coordinates. */
export function buildMetricPoints(
  series: number[],
  domainMin: number,
  domainMax: number,
  width = 520,
  height = 170,
  padX = 14,
  padY = 20
): PointCoord[] {
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;
  const range = Math.max(0.01, domainMax - domainMin);

  return series.map((val, i) => {
    const clamped = Math.min(domainMax, Math.max(domainMin, val));
    const x = padX + (i / Math.max(1, series.length - 1)) * usableW;
    const y = padY + (1 - (clamped - domainMin) / range) * usableH;
    return { x, y };
  });
}

/** Convert SVG points into a smooth cubic Bezier path string. */
export function buildSmoothCurvePath(pts: PointCoord[]): string {
  if (pts.length === 0) return "";
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cx = ((prev.x + curr.x) / 2).toFixed(1);
    d += ` C ${cx} ${prev.y.toFixed(1)}, ${cx} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }
  return d;
}

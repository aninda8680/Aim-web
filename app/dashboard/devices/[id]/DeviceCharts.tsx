"use client";

import { useState } from "react";
import { Activity } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";

export function SingleDayLineChart({
  data,
  label,
  unit,
  decimals = 1,
  emptyMessage,
  ariaLabel,
}: {
  data: { time: string; value: number }[];
  label: string;
  unit?: string;
  decimals?: number;
  emptyMessage: string;
  ariaLabel: string;
}) {
  if (data.length === 0) {
    return (
      <div className="flex h-72 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] px-4 text-center text-sm text-[var(--text-secondary)]">
        <Activity size={24} className="opacity-40" aria-hidden="true" />
        <span>{emptyMessage}</span>
      </div>
    );
  }

  return (
    <div className="h-80 w-full pt-2" role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 16, bottom: 20, left: -4 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--chart-grid)"
            vertical={false}
          />
          <XAxis
            dataKey="time"
            tick={{
              fill: "var(--chart-axis-text)",
              fontSize: 11,
              fontFamily: "var(--font-sans)",
            }}
            tickLine={false}
            axisLine={{ stroke: "var(--border-subtle)" }}
            minTickGap={30}
          />
          <YAxis
            tick={{
              fill: "var(--chart-axis-text)",
              fontSize: 11,
              fontFamily: "var(--font-sans)",
            }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${Number(v).toFixed(decimals)}${unit ? ` ${unit}` : ""}`}
            width={74}
          />
          <RechartsTooltip
            formatter={(value) => [
              `${Number(value).toFixed(decimals)}${unit ? ` ${unit}` : ""}`,
              label,
            ]}
            contentStyle={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              borderRadius: "10px",
              color: "var(--text-primary)",
              fontSize: "12px",
              fontFamily: "var(--font-sans)",
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            name={label}
            stroke="var(--chart-line)"
            strokeWidth={2.25}
            dot={false}
            activeDot={{
              r: 4.5,
              fill: "var(--chart-line)",
              stroke: "var(--bg-surface)",
              strokeWidth: 2,
            }}
            isAnimationActive={true}
            animationDuration={450}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SummaryBarChart({
  data,
  title,
  subtitle,
  keyPrefix,
  emptyLabel,
}: {
  data: Record<string, number>;
  title: string;
  subtitle: string;
  keyPrefix: string;
  emptyLabel: string;
}) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const entries = Object.entries(data).sort((a, b) => Number(a[0]) - Number(b[0]));

  if (entries.length === 0) {
    return (
      <div className="space-y-2">
        <div className="text-sm font-semibold text-[var(--text-primary)]">{title}</div>
        <div className="text-xs text-[var(--text-secondary)]">{subtitle}</div>
        <p className="py-8 text-center text-sm text-[var(--text-secondary)]">{emptyLabel}</p>
      </div>
    );
  }

  const max = Math.max(...entries.map(([, v]) => Math.max(0, v)), 0.001);
  const selectedEntry = entries.find(([k]) => k === activeKey) ?? entries[entries.length - 1];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">{title}</h3>
          <p className="text-xs text-[var(--text-secondary)]">{subtitle}</p>
        </div>
        {selectedEntry && (
          <span className="tabular rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
            {keyPrefix} {selectedEntry[0]}: {selectedEntry[1].toFixed(1)}
          </span>
        )}
      </div>

      <div
        className="flex h-28 items-end gap-1 border-b border-[var(--border-subtle)] pt-3"
        role="list"
        aria-label={title}
      >
        {entries.map(([k, v]) => {
          const safeV = Math.max(0, v);
          const pct = Math.max(6, (safeV / max) * 100);
          const isSelected = selectedEntry?.[0] === k;
          return (
            <button
              key={k}
              type="button"
              role="listitem"
              aria-label={`${keyPrefix} ${k}: ${v.toFixed(1)}`}
              onMouseEnter={() => setActiveKey(k)}
              onFocus={() => setActiveKey(k)}
              onClick={() => setActiveKey(k)}
              className="group relative flex h-full flex-1 flex-col items-center justify-end focus-visible:outline-2 focus-visible:outline-[var(--focus)]"
            >
              <span
                style={{ height: `${pct}%` }}
                className={`w-full rounded-t transition-colors ${
                  isSelected
                    ? "bg-[var(--brand-primary)]"
                    : "bg-[var(--brand-secondary)]/55 group-hover:bg-[var(--brand-secondary)]"
                }`}
              />
              <span className="tabular mt-1 text-[10px] text-[var(--text-secondary)]">{k}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

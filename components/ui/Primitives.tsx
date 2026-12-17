"use client";

import {
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { X } from "lucide-react";

export function Button({
  variant = "secondary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet";
}) {
  return (
    <button
      {...props}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors duration-150 disabled:opacity-50 ${
        variant === "primary"
          ? "bg-[var(--brand-primary)] text-[var(--brand-on-primary)] hover:bg-[var(--brand-hover)]"
          : variant === "quiet"
            ? "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`control w-full ${className}`} />;
}

export function StatusDot({
  status,
  labels,
}: {
  status: "online" | "offline" | "warning";
  labels?: { online?: string; offline?: string; warning?: string };
}) {
  const label =
    status === "online"
      ? labels?.online ?? "Online"
      : status === "offline"
        ? labels?.offline ?? "Offline"
        : labels?.warning ?? "Warning";

  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium">
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full"
        style={{
          background:
            status === "online"
              ? "var(--online-text)"
              : status === "offline"
                ? "var(--offline-text)"
                : "var(--warning-text)",
        }}
      />
      {label}
    </span>
  );
}

export function BatteryBar({
  value,
  unavailableLabel = "Battery unavailable",
}: {
  value?: number;
  unavailableLabel?: string;
}) {
  const pct =
    value === undefined || !Number.isFinite(Number(value))
      ? 0
      : Math.max(0, Math.min(100, Number(value)));
  return (
    <span
      className="inline-flex items-center gap-2 mono text-sm"
      aria-label={value === undefined ? unavailableLabel : `Battery ${pct}%`}
    >
      <span className="h-1.5 w-12 overflow-hidden rounded-sm bg-[var(--bg-muted)]">
        <span
          className="block h-full transition-all duration-300"
          style={{
            width: `${pct}%`,
            background: pct < 20 ? "var(--warning-text)" : "var(--brand-secondary)",
          }}
        />
      </span>
      {value === undefined ? "—" : `${pct}%`}
    </span>
  );
}

export function MetricTile({
  label,
  value,
  unit,
  freshness,
  trend,
  icon,
}: {
  label: string;
  value?: number;
  unit: string;
  freshness: string;
  trend?: string;
  icon?: ReactNode;
}) {
  const isPh = unit === "pH" || label.toLowerCase() === "ph";
  return (
    <div className="panel flex min-h-36 flex-col p-5 transition-colors hover:border-[var(--border-strong)]">
      <div className="flex items-center justify-between gap-2 text-sm font-medium text-[var(--text-secondary)]">
        <span>{label}</span>
        {icon && <span className="text-[var(--brand-secondary)]">{icon}</span>}
      </div>
      <div className="mt-3 text-[30px] font-semibold leading-none tabular tracking-tight text-[var(--text-primary)]">
        {value === undefined || !Number.isFinite(Number(value))
          ? "—"
          : Number(value).toFixed(isPh ? 2 : 1)}{" "}
        <span className="text-sm font-normal tracking-normal text-[var(--text-secondary)]">
          {unit}
        </span>
      </div>
      <div className="mt-auto pt-3 text-xs text-[var(--text-secondary)]">
        {trend ? `${trend} · ` : ""}
        {freshness}
      </div>
    </div>
  );
}

export function DataTable({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-auto ${className}`}>
      <table className="data-table">{children}</table>
    </div>
  );
}

export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
}: {
  tabs: { key: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % tabs.length;
      onChange(tabs[next].key);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + tabs.length) % tabs.length;
      onChange(tabs[prev].key);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      onChange(tabs[0].key);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      onChange(tabs[tabs.length - 1].key);
      tabRefs.current[tabs.length - 1]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex gap-1 overflow-x-auto border-b border-[var(--border-subtle)]"
    >
      {tabs.map((tab, idx) => (
        <button
          key={tab.key}
          ref={(el) => {
            tabRefs.current[idx] = el;
          }}
          id={`tab-${tab.key}`}
          type="button"
          role="tab"
          aria-selected={value === tab.key}
          aria-controls={`tabpanel-${tab.key}`}
          tabIndex={value === tab.key ? 0 : -1}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          onClick={() => onChange(tab.key)}
          className={`min-h-11 shrink-0 border-b-2 px-4 text-sm font-semibold transition-colors ${
            value === tab.key
              ? "border-[var(--brand-primary)] text-[var(--brand-primary)]"
              : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
  closeLabel = "Close dialog",
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  closeLabel?: string;
}) {
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      const focusable = dialogRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusable?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-md rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-menu)]"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">{title}</h2>
          <Button
            variant="quiet"
            onClick={onClose}
            aria-label={closeLabel}
            className="!px-2.5"
          >
            <X size={18} />
          </Button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function Toast({
  message,
  tone = "info",
  onClose,
  dismissLabel = "Dismiss notification",
}: {
  message: string;
  tone?: "info" | "error";
  onClose: () => void;
  dismissLabel?: string;
}) {
  if (!message) return null;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className="fixed bottom-4 right-4 z-[60] flex max-w-sm items-center gap-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm shadow-[var(--shadow-menu)]"
    >
      <span>{message}</span>
      <Button
        variant="quiet"
        onClick={onClose}
        aria-label={dismissLabel}
        className="!min-h-9 !px-2"
      >
        <X size={16} />
      </Button>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="panel px-6 py-10">
      <h3 className="text-base font-semibold text-[var(--text-primary)]">{title}</h3>
      {description && (
        <p className="mt-2 max-w-lg text-sm text-[var(--text-secondary)]">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ChartCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2 className="panel-title">{title}</h2>
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

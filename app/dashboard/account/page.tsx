"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Copy } from "lucide-react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Badge } from "@/components/ui/Badge";
import { BatteryBar, Button, StatusDot } from "@/components/ui/Primitives";

export default function AccountPage() {
  const { user, admin, isAdmin, customer, customerId, customers, waitlist, displayName, devices } =
    useAuth();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.account;

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const reset = async () => {
    if (!user?.email) return;
    setSending(true);
    setMessage("");
    setError("");
    try {
      await sendPasswordResetEmail(auth, user.email);
      setMessage(t.resetSent(user.email));
    } catch {
      setError(t.resetError);
    } finally {
      setSending(false);
    }
  };

  const copyId = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {}
  };

  const statusLabels = {
    online: copy.common.online,
    offline: copy.common.offline,
    warning: copy.common.warning,
  };

  return (
    <div className="page-shell max-w-5xl space-y-6">
      <div className="page-heading">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">{isAdmin ? t.adminSubtitle : t.subtitle}</p>
        </div>
      </div>

      {/* Profile */}
      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">{t.profileTitle}</h2>
        </div>
        <dl className="grid gap-3 p-4 sm:grid-cols-3">
          <div className="account-profile-field">
            <dt className="text-xs font-semibold text-[var(--text-secondary)]">
              {t.nameLabel}
            </dt>
            <dd className="mt-1.5 font-semibold text-[var(--text-primary)]">
              {displayName}
            </dd>
          </div>
          <div className="account-profile-field">
            <dt className="text-xs font-semibold text-[var(--text-secondary)]">
              {t.emailLabel}
            </dt>
            <dd className="mt-1.5 break-all text-sm font-medium text-[var(--text-primary)]">
              {user?.email}
            </dd>
          </div>
          <div className="account-profile-field">
            <dt className="text-xs font-semibold text-[var(--text-secondary)]">
              {isAdmin ? t.roleLabel : t.statusLabel}
            </dt>
            <dd className="mt-1.5">
              {isAdmin ? (
                <Badge variant="online" className="uppercase">
                  {admin?.role || copy.shell.adminRoleFallback}
                </Badge>
              ) : (
                <StatusDot
                  status={
                    customer?.status?.toLowerCase() === "inactive" ? "offline" : "online"
                  }
                  labels={statusLabels}
                />
              )}
            </dd>
          </div>
        </dl>
      </section>

      {/* Preferences (Theme & Language) */}
      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">{t.preferencesTitle}</h2>
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {t.languageLabel}
            </span>
            <LanguageSwitcher label={t.languageLabel} />
          </div>
        </div>
      </section>

      {/* Assigned Devices / Managed Fleet */}
      {isAdmin ? (
        <section className="panel">
          <div className="panel-header">
            <h2 className="panel-title">{t.managedFleetTitle}</h2>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-3">
            <Link
              href="/dashboard/customers"
              className="account-profile-field flex items-center justify-between transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.managedCustomersLabel}
                </div>
                <div className="mt-1 text-2xl font-semibold tabular text-[var(--text-primary)]">
                  {customers.length}
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--brand-secondary)]">
                {t.viewCustomers}
              </span>
            </Link>
            <Link
              href="/dashboard/devices"
              className="account-profile-field flex items-center justify-between transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.managedDevicesLabel}
                </div>
                <div className="mt-1 text-2xl font-semibold tabular text-[var(--text-primary)]">
                  {devices.length}
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--brand-secondary)]">
                {t.viewDevices}
              </span>
            </Link>
            <Link
              href="/dashboard/waitlist"
              className="account-profile-field flex items-center justify-between transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.managedWaitlistLabel}
                </div>
                <div className="mt-1 text-2xl font-semibold tabular text-[var(--text-primary)]">
                  {waitlist.length}
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--brand-secondary)]">
                {t.viewWaitlist}
              </span>
            </Link>
          </div>
        </section>
      ) : (
        <section className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              {t.devicesTitle} <span className="mono muted">({devices.length})</span>
            </h2>
          </div>
          {devices.length === 0 ? (
            <div className="p-5 text-sm text-[var(--text-secondary)]">{t.noDevices}</div>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)]">
              {devices.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/dashboard/devices/${encodeURIComponent(d.id)}`}
                    className="flex min-h-14 items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <span className="mono font-semibold text-[var(--brand-secondary)]">
                      {d.id}
                    </span>
                    <span className="flex items-center gap-4">
                      <StatusDot status={d.status} labels={statusLabels} />
                      <BatteryBar value={d.battery} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Security */}
      <section className="panel p-5">
        <h2 className="panel-title">{t.securityTitle}</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {t.securityDesc(user?.email || "")}
        </p>
        {message && (
          <p role="status" className="mt-3 text-sm font-medium text-[var(--online-text)]">
            {message}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-[var(--offline-text)]">
            {error}
          </p>
        )}
        <Button onClick={reset} disabled={sending || !user?.email} className="mt-4">
          {sending ? t.sending : t.sendReset}
        </Button>
      </section>

      {/* Secondary Support & Diagnostics Disclosure */}
      <details className="panel group">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-semibold text-[var(--text-primary)]">
          <div>
            <span>{t.diagnosticsTitle}</span>
            <p className="mt-0.5 text-xs font-normal text-[var(--text-secondary)]">
              {t.diagnosticsSubtitle}
            </p>
          </div>
          <ChevronDown
            size={18}
            className="shrink-0 text-[var(--text-secondary)] transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="grid gap-3 border-t border-[var(--border-subtle)] p-4 sm:grid-cols-2">
          <div className="account-profile-field flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                {t.customerIdLabel}
              </div>
              <div className="mono mt-1 break-all text-xs text-[var(--text-primary)]">
                {customerId || t.notLinked}
              </div>
            </div>
            {customerId && (
              <button
                type="button"
                onClick={() => copyId("cid", customerId)}
                aria-label={`${copy.common.copy} ${t.customerIdLabel}`}
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {copiedKey === "cid" ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedKey === "cid" ? copy.common.copied : copy.common.copy}</span>
              </button>
            )}
          </div>

          <div className="account-profile-field flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                {t.authUidLabel}
              </div>
              <div className="mono mt-1 break-all text-xs text-[var(--text-primary)]">
                {user?.uid}
              </div>
            </div>
            {user?.uid && (
              <button
                type="button"
                onClick={() => copyId("uid", user.uid)}
                aria-label={`${copy.common.copy} ${t.authUidLabel}`}
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {copiedKey === "uid" ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedKey === "uid" ? copy.common.copied : copy.common.copy}</span>
              </button>
            )}
          </div>
        </div>
      </details>
    </div>
  );
}

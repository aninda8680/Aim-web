"use client";

import { useActionState, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { joinWaitlist } from "@/app/waitlist/actions";
import { usePreferences } from "@/context/PreferencesContext";
import { waitlistCopy } from "@/lib/i18n/waitlist";

export function WaitlistForm() {
  const { locale } = usePreferences();
  const t = waitlistCopy[locale];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, formAction, pending] = useActionState(joinWaitlist, "idle");
  const joined = status === "joined";
  const error =
    !pending &&
    (status === "invalidName" || status === "invalid" || status === "unavailable")
      ? t[status]
      : null;

  return (
    <form action={formAction} aria-labelledby="closing-title" className="launch-waitlist-form">
      <label htmlFor="waitlist-name">{t.name}</label>
      <input
        id="waitlist-name"
        name="name"
        type="text"
        autoComplete="name"
        maxLength={120}
        required
        readOnly={pending || joined}
        placeholder={t.namePlaceholder}
        aria-invalid={status === "invalidName" && !pending}
        aria-describedby={error ? "waitlist-error" : undefined}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <label htmlFor="waitlist-email">{t.email}</label>
      <input
        id="waitlist-email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={254}
        required
        readOnly={pending || joined}
        placeholder={t.emailPlaceholder}
        aria-invalid={status === "invalid" && !pending}
        aria-describedby={error ? "waitlist-error" : undefined}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <div className="launch-waitlist-action">
        <button
          type="submit"
          disabled={pending || joined}
          data-joined={joined ? "" : undefined}
          className="launch-button launch-button-primary"
        >
          {joined ? (
            <span>{t.joined}</span>
          ) : (
            <>
              {pending ? t.pending : t.join}
              <ArrowUpRight size={16} aria-hidden="true" />
            </>
          )}
        </button>
        {joined && (
          <span className="launch-waitlist-burst" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
        )}
      </div>
      {error && <p id="waitlist-error" role="alert">{error}</p>}
      <p className="sr-only" role="status">{joined && t.joined}</p>
    </form>
  );
}

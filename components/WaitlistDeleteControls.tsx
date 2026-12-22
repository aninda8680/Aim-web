"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy } from "@/lib/i18n";
import type { WaitlistEntry } from "@/lib/userDevices";
import { Button, Modal, Toast } from "@/components/ui/Primitives";

export function WaitlistDeleteButton({
  entry,
  onSelect,
}: {
  entry: WaitlistEntry;
  onSelect: (entry: WaitlistEntry) => void;
}) {
  const { locale } = usePreferences();
  const t = portalCopy[locale].waitlist;
  const label = t.deleteAria(entry.name || entry.email);

  return (
    <button
      type="button"
      onClick={() => onSelect(entry)}
      aria-label={label}
      title={t.deleteAction}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-transparent text-[var(--text-secondary)] transition-colors hover:border-[var(--offline-text)]/25 hover:bg-[var(--offline-bg)] hover:text-[var(--offline-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
    >
      <Trash2 size={16} aria-hidden="true" />
    </button>
  );
}

export function useWaitlistDeleteControls() {
  const { removeWaitlistEntry } = useAuth();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.waitlist;

  const [pendingEntry, setPendingEntry] = useState<WaitlistEntry | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: "info" | "error" }>({
    message: "",
    tone: "info",
  });

  const handleConfirm = async () => {
    if (!pendingEntry || deleting) return;
    setDeleting(true);
    try {
      await removeWaitlistEntry(pendingEntry.id);
      setPendingEntry(null);
      setToast({ message: t.deleteModal.successToast, tone: "info" });
    } catch {
      setToast({ message: t.deleteModal.errorToast, tone: "error" });
    } finally {
      setDeleting(false);
    }
  };

  const targetDisplay = pendingEntry
    ? pendingEntry.name
      ? `${pendingEntry.name} (${pendingEntry.email})`
      : pendingEntry.email
    : "";

  const dialog = (
    <>
      <Modal
        open={Boolean(pendingEntry)}
        title={t.deleteModal.title}
        onClose={() => {
          if (!deleting) setPendingEntry(null);
        }}
        closeLabel={copy.common.close}
      >
        <div className="space-y-4 text-sm">
          <p className="leading-relaxed text-[var(--text-secondary)]">
            {t.deleteModal.description(targetDisplay)}
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button disabled={deleting} onClick={() => setPendingEntry(null)}>
              {copy.common.cancel}
            </Button>
            <Button
              disabled={deleting}
              onClick={handleConfirm}
              className="!border-[var(--offline-text)]/35 !bg-[var(--offline-bg)] !text-[var(--offline-text)] hover:opacity-90"
            >
              <Trash2 size={15} aria-hidden="true" />
              <span>{deleting ? t.deleteModal.deleting : t.deleteModal.confirm}</span>
            </Button>
          </div>
        </div>
      </Modal>

      <Toast
        message={toast.message}
        tone={toast.tone}
        onClose={() => setToast({ message: "", tone: "info" })}
      />
    </>
  );

  return {
    requestDelete: setPendingEntry,
    dialog,
  };
}

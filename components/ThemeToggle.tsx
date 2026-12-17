"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";

export function ThemeToggle({
  label = "Toggle color theme",
  lightTitle = "Switch to dark mode",
  darkTitle = "Switch to light mode",
}: {
  label?: string;
  lightTitle?: string;
  darkTitle?: string;
}) {
  const { theme, toggleTheme } = usePreferences();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={theme === "light" ? lightTitle : darkTitle}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors"
    >
      {theme === "light" ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
    </button>
  );
}

export type Locale = "en" | "bn" | "hi";
export type ThemeMode = "light" | "dark";

export const LOCALES: { value: Locale; label: string; shortLabel: string }[] = [
  { value: "en", label: "English", shortLabel: "EN" },
  { value: "bn", label: "বাংলা", shortLabel: "বাং" },
  { value: "hi", label: "हिन्दी", shortLabel: "हिं" },
];

export type MetricKey = "moisture" | "temperature" | "ph" | "ec" | "n" | "p" | "k";

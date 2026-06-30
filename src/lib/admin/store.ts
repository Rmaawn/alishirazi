"use client";

import { COLOR_TOKENS, type ThemeMode } from "./config";

/**
 * Browser-local admin store. No backend: edits persist in localStorage on the
 * admin's own device and can be exported as files to commit for a permanent,
 * public change.
 */

const PREFIX = "alishirazi.admin.";
export const COLORS_KEY = PREFIX + "colors";

export function loadSection<T>(id: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(PREFIX + id);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveSection(id: string, data: unknown) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PREFIX + id, JSON.stringify(data));
  } catch {
    /* storage full / disabled — ignore */
  }
}

export function clearSection(id: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(PREFIX + id);
  } catch {
    /* ignore */
  }
}

/* ------------------------------- Colours --------------------------------- */

export type ColorOverrides = {
  dark: Record<string, string>;
  light: Record<string, string>;
};

export const EMPTY_COLORS: ColorOverrides = { dark: {}, light: {} };

export function loadColors(): ColorOverrides {
  return loadSection<ColorOverrides>("colors", EMPTY_COLORS);
}

export function saveColors(overrides: ColorOverrides) {
  saveSection("colors", overrides);
}

/** Build the CSS that applies the colour overrides for both themes. */
export function buildColorCss(overrides: ColorOverrides): string {
  const block = (sel: string, map: Record<string, string>) => {
    const lines = Object.entries(map)
      .filter(([, v]) => v)
      .map(([token, v]) => `  --${token}: ${v};`);
    return lines.length ? `${sel} {\n${lines.join("\n")}\n}` : "";
  };
  return [
    block(":root", overrides.dark),
    block('[data-theme="light"]', overrides.light),
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** Default value for a token in a given theme (from config). */
export function colorDefault(token: string, mode: ThemeMode): string {
  const t = COLOR_TOKENS.find((c) => c.token === token);
  return t ? t[mode] : "#000000";
}

/* ------------------------------- Export ---------------------------------- */

export function downloadFile(
  filename: string,
  content: string,
  type = "application/json",
) {
  if (typeof window === "undefined") return;
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/** Read a File as a data URL (used for image uploads → base64 preview). */
export function readImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

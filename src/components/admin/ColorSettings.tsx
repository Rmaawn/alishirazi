"use client";

import { useEffect, useState } from "react";
import { COLOR_TOKENS, type ThemeMode } from "@/lib/admin/config";
import {
  buildColorCss,
  clearSection,
  downloadFile,
  EMPTY_COLORS,
  loadColors,
  saveColors,
  type ColorOverrides,
} from "@/lib/admin/store";
import { COLORS_CHANGED_EVENT } from "./ColorVarsProvider";
import { useTheme } from "@/components/layout/ThemeProvider";

function notifyChanged() {
  window.dispatchEvent(new Event(COLORS_CHANGED_EVENT));
}

export function ColorSettings() {
  const { theme } = useTheme();
  const [mode, setMode] = useState<ThemeMode>(theme);
  const [overrides, setOverrides] = useState<ColorOverrides>(EMPTY_COLORS);

  useEffect(() => {
    setOverrides(loadColors());
  }, []);

  // Edit the palette of whichever theme the site is currently showing.
  useEffect(() => setMode(theme), [theme]);

  function setColor(token: string, value: string) {
    setOverrides((prev) => {
      const next: ColorOverrides = {
        dark: { ...prev.dark },
        light: { ...prev.light },
      };
      next[mode][token] = value;
      saveColors(next);
      notifyChanged();
      return next;
    });
  }

  function resetAll() {
    clearSection("colors");
    setOverrides(EMPTY_COLORS);
    notifyChanged();
  }

  function exportCss() {
    const css = buildColorCss(overrides);
    downloadFile(
      "palette.css",
      css ||
        "/* No colour changes yet — adjust a colour to generate overrides. */",
      "text/css",
    );
  }

  return (
    <div className="flex flex-col gap-7">
      <p className="rounded-xl border border-warm/15 bg-warm/5 p-4 text-sm leading-relaxed text-warm">
        رنگ‌ها را برای حالت انتخاب‌شده تغییر دهید؛ کل سایت بلافاصله به‌روزرسانی
        می‌شود. این تغییرات روی همین مرورگر ذخیره می‌شوند. برای دائمی و عمومی‌شدن،
        دکمه‌ی «خروجی پالت» را بزنید و فایل را به توسعه‌دهنده بدهید یا در
        <span dir="ltr"> globals.css </span> قرار دهید.
      </p>

      <div className="inline-flex items-center gap-0.5 self-start rounded-full border border-warm/25 bg-warm/5 p-1 text-sm">
        {(["dark", "light"] as ThemeMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-4 py-1.5 transition-colors ${
              mode === m ? "bg-gold text-ink" : "text-warm hover:text-stone"
            }`}
          >
            {m === "dark" ? "حالت تیره" : "حالت روشن"}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {COLOR_TOKENS.map((c) => {
          const current = overrides[mode][c.token] ?? c[mode];
          return (
            <div
              key={c.token}
              className="flex items-center gap-4 rounded-xl border border-warm/15 bg-charcoal/50 p-4"
            >
              <input
                type="color"
                value={/^#[0-9a-fA-F]{6}$/.test(current) ? current : "#000000"}
                onChange={(e) => setColor(c.token, e.target.value)}
                aria-label={c.label}
                className="h-11 w-11 shrink-0 cursor-pointer rounded-lg border border-warm/20 bg-transparent"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-stone">{c.label}</p>
                <p className="truncate text-xs text-warm">{c.help}</p>
                <input
                  type="text"
                  dir="ltr"
                  value={current}
                  onChange={(e) => setColor(c.token, e.target.value)}
                  className="mt-2 w-full rounded-lg border border-warm/25 bg-warm/5 px-3 py-1.5 text-xs text-stone focus:border-gold focus:outline-none"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={exportCss}
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
        >
          خروجی پالت (فایل CSS)
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-full border border-warm/30 px-5 py-2.5 text-sm text-warm transition-colors hover:border-gold hover:text-gold"
        >
          بازگردانی همه‌ی رنگ‌ها
        </button>
      </div>
    </div>
  );
}

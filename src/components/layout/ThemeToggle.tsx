"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const t = useTranslations("a11y");
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(isDark ? "lightMode" : "darkMode")}
      title={t(isDark ? "lightMode" : "darkMode")}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-full border border-warm/25 bg-warm/5 text-warm backdrop-blur-sm transition-colors hover:border-gold hover:text-gold",
        className,
      )}
    >
      {isDark ? <Sun className="h-[1.15rem] w-[1.15rem]" /> : <Moon className="h-[1.15rem] w-[1.15rem]" />}
    </button>
  );
}

"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, localeLabel, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LangSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-warm/25 bg-warm/5 p-1 text-sm tracking-widest backdrop-blur-sm",
        className,
      )}
    >
      {routing.locales.map((l) => {
        const isActive = l === locale;
        return (
          <button
            key={l}
            type="button"
            onClick={() => router.replace(pathname, { locale: l })}
            aria-current={isActive ? "true" : undefined}
            aria-label={localeLabel[l]}
            className={cn(
              "rounded-full px-3 py-1 font-medium uppercase leading-none transition-colors",
              isActive
                ? "bg-gold text-ink shadow-sm"
                : "text-warm hover:text-stone",
            )}
          >
            {l === "fa" ? "فا" : "EN"}
          </button>
        );
      })}
    </div>
  );
}

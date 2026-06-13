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
      className={cn("flex items-center gap-2 text-xs tracking-widest", className)}
    >
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span className="text-warm/40">/</span>}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: l })}
            aria-current={l === locale ? "true" : undefined}
            className={cn(
              "uppercase transition-colors",
              l === locale ? "text-gold" : "text-warm hover:text-stone",
            )}
          >
            {l === "fa" ? "فا" : "EN"}
            <span className="sr-only">{localeLabel[l]}</span>
          </button>
        </span>
      ))}
    </div>
  );
}

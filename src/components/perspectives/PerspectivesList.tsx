"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import type { Perspective } from "@/lib/content";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

type Cat = "all" | "art" | "philosophy";

export function PerspectivesList({
  items,
  locale,
}: {
  items: Perspective[];
  locale: Locale;
}) {
  const tc = useTranslations("categories");
  const t = useTranslations("common");
  const [cat, setCat] = useState<Cat>("all");

  const filtered = useMemo(
    () => (cat === "all" ? items : items.filter((i) => i.category === cat)),
    [items, cat],
  );

  const cats: Cat[] = ["all", "art", "philosophy"];

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-warm/10 pb-8">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full border px-5 py-2 text-xs tracking-wide transition-colors",
              cat === c
                ? "border-gold bg-gold/10 text-gold"
                : "border-warm/25 text-warm hover:border-stone/40 hover:text-stone",
            )}
          >
            {tc(c)}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-warm/10 bg-warm/10 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Link
                href={`/perspectives/${p.slug}`}
                className="group flex h-full flex-col gap-4 bg-ink p-8 transition-colors hover:bg-charcoal md:p-10"
              >
                <span className="text-xs uppercase tracking-widest text-bronze">
                  {tc(p.category)} · {formatDate(p.date, locale)}
                </span>
                <h3 className="font-display text-2xl text-stone md:text-3xl">
                  {p.title}
                </h3>
                <p className="text-pretty text-warm">{p.excerpt}</p>
                <span className="mt-auto pt-4 text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  {t("readMore")} →
                </span>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

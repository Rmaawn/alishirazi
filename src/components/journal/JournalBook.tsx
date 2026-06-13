"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { JournalEntry } from "@/lib/content";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/utils";
import { SmartImage } from "@/components/ui/SmartImage";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";

export function JournalBook({
  entries,
  locale,
}: {
  entries: JournalEntry[];
  locale: Locale;
}) {
  const t = useTranslations("common");
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);

  if (entries.length === 0) return null;
  const entry = entries[i];

  function go(step: number) {
    setDir(step);
    setI((prev) => (prev + step + entries.length) % entries.length);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div
        className="relative rounded-2xl border border-warm/15 bg-[#13110d] p-3 shadow-[0_50px_80px_-40px_rgba(0,0,0,0.9)]"
        style={{ perspective: 2000 }}
      >
        {/* spine */}
        <div className="pointer-events-none absolute inset-y-3 start-1/2 z-10 hidden w-px -translate-x-1/2 bg-warm/20 md:block" />

        <div className="relative min-h-[26rem] overflow-hidden rounded-xl">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={entry.slug}
              custom={dir}
              initial={
                reduce
                  ? { opacity: 0 }
                  : { rotateY: dir > 0 ? 28 : -28, opacity: 0 }
              }
              animate={{ rotateY: 0, opacity: 1 }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { rotateY: dir > 0 ? -28 : 28, opacity: 0 }
              }
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: dir > 0 ? "left center" : "right center" }}
              className="grid md:grid-cols-2"
            >
              {/* Left page — photograph */}
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[26rem]">
                <SmartImage
                  src={entry.photo}
                  alt={entry.title}
                  tone="marble"
                  seed={i + 2}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full"
                />
              </div>

              {/* Right page — reflection */}
              <div className="flex flex-col justify-center gap-4 bg-[#f4f1ea] p-8 text-ink md:p-12">
                <span className="text-xs uppercase tracking-widest text-bronze-deep">
                  {formatDate(entry.date, locale)}
                  {entry.place ? ` · ${entry.place}` : ""}
                </span>
                <h3 className="font-display text-3xl leading-tight">
                  {entry.title}
                </h3>
                <p className="line-clamp-[6] text-pretty leading-relaxed text-warm-dark">
                  {entry.excerpt}
                </p>
                <Link
                  href={`/journal/${entry.slug}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-bronze-deep hover:text-ink"
                >
                  {t("readMore")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="previous"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-warm/30 text-stone transition-colors hover:border-gold hover:text-gold"
        >
          <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <span className="text-sm tabular-nums text-warm">
          {i + 1} / {entries.length}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="next"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-warm/30 text-stone transition-colors hover:border-gold hover:text-gold"
        >
          <ArrowRight className="h-5 w-5 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}

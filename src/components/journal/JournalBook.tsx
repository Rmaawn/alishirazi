"use client";

import { useCallback, useEffect, useState } from "react";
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

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setI((prev) => (prev + step + entries.length) % entries.length);
    },
    [entries.length],
  );

  // Keyboard page-turning. ArrowRight always advances; mirrored under RTL so it
  // matches the on-screen button direction.
  useEffect(() => {
    const rtl = locale === "fa";
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      else if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, locale]);

  if (entries.length === 0) return null;
  const entry = entries[i];

  // The leaf turns around the spine: forward turns lift from the right edge,
  // backward from the left — giving a genuine page-flip rather than a slide.
  const turnOrigin = dir > 0 ? "left center" : "right center";

  return (
    <div className="mx-auto max-w-5xl">
      {/* Book body — perspective gives the turning leaf real depth. */}
      <div
        className="relative rounded-[1.25rem] bg-surface-book p-3 shadow-[0_60px_90px_-45px_rgba(0,0,0,0.85)] ring-1 ring-warm/15 md:p-4"
        style={{ perspective: 2200 }}
      >
        {/* Page-stack thickness on both outer edges (implies many leaves). */}
        <div className="pointer-events-none absolute inset-y-4 -start-1 z-0 hidden w-2 rounded-s bg-gradient-to-r from-black/30 to-transparent md:block" />
        <div className="pointer-events-none absolute inset-y-4 -end-1 z-0 hidden w-2 rounded-e bg-gradient-to-l from-black/30 to-transparent md:block" />

        {/* Central spine */}
        <div className="pointer-events-none absolute inset-y-3 start-1/2 z-20 hidden w-[3px] -translate-x-1/2 bg-gradient-to-b from-black/10 via-black/40 to-black/10 md:block" />

        <div
          className="relative min-h-[28rem] overflow-hidden rounded-[0.75rem]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            <motion.div
              key={entry.slug}
              custom={dir}
              initial={
                reduce
                  ? { opacity: 0 }
                  : { rotateY: dir > 0 ? 105 : -105, opacity: 0.2, z: -60 }
              }
              animate={{ rotateY: 0, opacity: 1, z: 0 }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { rotateY: dir > 0 ? -105 : 105, opacity: 0.2, z: -60 }
              }
              transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
              style={{
                transformOrigin: turnOrigin,
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              className="relative grid md:grid-cols-2"
            >
              {/* Light catching the curling page — peaks mid-turn. */}
              {!reduce && (
                <motion.div
                  aria-hidden
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: 0.7 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`pointer-events-none absolute inset-0 z-30 ${
                    dir > 0
                      ? "bg-gradient-to-l from-black/55 via-black/15 to-transparent"
                      : "bg-gradient-to-r from-black/55 via-black/15 to-transparent"
                  }`}
                />
              )}

              {/* Left page — photograph */}
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[28rem]">
                <SmartImage
                  src={entry.photo}
                  alt={entry.title}
                  tone="marble"
                  seed={i + 2}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-black/15" />
              </div>

              {/* Right page — reflection (cream paper, fixed in both themes) */}
              <div className="relative flex flex-col justify-center gap-4 bg-[#f4f1ea] p-8 text-[#1b1813] md:p-12">
                <div className="pointer-events-none absolute inset-y-0 start-0 w-6 bg-gradient-to-r from-black/10 to-transparent" />
                <span className="text-xs uppercase tracking-widest text-[#6f5634]">
                  {formatDate(entry.date, locale)}
                  {entry.place ? ` · ${entry.place}` : ""}
                </span>
                <h3 className="font-display text-3xl leading-tight">
                  {entry.title}
                </h3>
                <p className="line-clamp-[6] text-pretty leading-relaxed text-[#4b473f]">
                  {entry.excerpt}
                </p>
                <Link
                  href={`/journal/${entry.slug}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#6f5634] hover:text-[#1b1813]"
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

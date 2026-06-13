"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import type { Artwork } from "@/lib/content";
import { ArtworkCard } from "./ArtworkCard";
import { cn } from "@/lib/utils";

export function ArtworkGallery({
  artworks,
  collections,
}: {
  artworks: Artwork[];
  collections: string[];
}) {
  const t = useTranslations("pages.artworks");
  const [active, setActive] = useState<string>("__all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return artworks.filter((a) => {
      const inCollection = active === "__all" || a.collection === active;
      const inQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        (a.materials?.toLowerCase().includes(q) ?? false);
      return inCollection && inQuery;
    });
  }, [artworks, active, query]);

  const pills = ["__all", ...collections];

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-warm/10 pb-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {pills.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs tracking-wide transition-colors",
                active === c
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-warm/25 text-warm hover:border-stone/40 hover:text-stone",
              )}
            >
              {c === "__all" ? t("filterAll") : c}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full max-w-xs rounded-full border border-warm/25 bg-transparent px-5 py-2.5 text-sm text-stone placeholder:text-warm/60 focus:border-gold focus:outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-24 text-center text-warm">{t("empty")}</p>
      ) : (
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((art, i) => (
              <motion.div
                key={art.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
              >
                <ArtworkCard artwork={art} index={i} priority={i < 3} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

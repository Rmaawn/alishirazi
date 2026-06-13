"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import type { Nft } from "@/lib/nfts";
import type { Locale } from "@/i18n/routing";
import { SmartImage } from "@/components/ui/SmartImage";
import { ArrowUpRight } from "@/components/ui/icons";

export function NftFrame({ nft, index = 0 }: { nft: Nft; index?: number }) {
  const t = useTranslations("pages.nft");
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();

  return (
    <motion.figure
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
      whileHover={reduce ? undefined : { y: -8 }}
      className="group relative flex flex-col"
    >
      {/* Frame */}
      <div className="relative rounded-[3px] bg-gradient-to-br from-[#2a241a] via-[#4a3c26] to-[#211c14] p-3 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] ring-1 ring-bronze/30">
        <div className="relative aspect-square overflow-hidden bg-ink ring-1 ring-black/40">
          <SmartImage
            src={nft.image}
            alt={nft.title[locale]}
            tone="graphite"
            seed={index + 3}
            sizes="(max-width: 768px) 80vw, 30vw"
            className="h-full w-full"
          />
          {/* gallery spotlight */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(201,168,106,0.18),transparent_70%)]" />
        </div>
      </div>

      {/* Museum plaque */}
      <figcaption className="mx-auto -mt-px w-[78%] translate-y-4 bg-stone px-4 py-3 text-ink shadow-lg">
        <p className="font-display text-lg leading-tight">{nft.title[locale]}</p>
        <p className="text-[0.7rem] uppercase tracking-widest text-warm-dark">
          {nft.collection[locale]}
        </p>
        <div className="mt-2 flex items-center justify-between border-t border-ink/10 pt-2 text-xs">
          <span className="font-medium text-bronze-deep">{nft.price}</span>
          <span className="text-warm-dark">{nft.blockchain}</span>
        </div>
        <a
          href={nft.marketplace}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 rounded-full bg-ink py-2 text-[0.7rem] uppercase tracking-widest text-stone transition-colors hover:bg-bronze-deep"
        >
          {t("viewOnMarket")}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </figcaption>
    </motion.figure>
  );
}

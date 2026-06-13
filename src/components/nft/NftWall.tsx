"use client";

import { useLocale } from "next-intl";
import { nfts, type Nft } from "@/lib/nfts";
import type { Locale } from "@/i18n/routing";
import { NftFrame } from "./NftFrame";

export function NftWall() {
  const locale = useLocale() as Locale;

  // Group into gallery "walls" by collection.
  const groups = nfts.reduce<Record<string, Nft[]>>((acc, n) => {
    const key = n.collection[locale];
    (acc[key] ??= []).push(n);
    return acc;
  }, {});

  let i = 0;

  return (
    <div className="space-y-28">
      {Object.entries(groups).map(([collection, items]) => (
        <section key={collection} className="relative">
          {/* Wall */}
          <div className="absolute inset-x-0 top-0 -z-10 h-[70%] marble-dark rounded-3xl border border-warm/10" />
          {/* Floor reflection */}
          <div className="absolute inset-x-0 bottom-0 -z-10 h-[40%] rounded-3xl bg-gradient-to-t from-black/60 to-transparent" />

          <div className="px-6 pt-12 md:px-12">
            <h2 className="font-display text-center text-2xl text-stone md:text-3xl">
              {collection}
            </h2>
            <div className="mx-auto mt-2 h-px w-16 bg-bronze/50" />
          </div>

          <div className="grid gap-12 px-6 py-16 sm:grid-cols-2 md:px-16 lg:grid-cols-3">
            {items.map((nft) => (
              <NftFrame key={nft.id} nft={nft} index={i++} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

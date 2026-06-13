import type { Locale } from "@/i18n/routing";

export type Nft = {
  id: string;
  title: Record<Locale, string>;
  collection: Record<Locale, string>;
  image?: string; // /images/nft/...
  price: string;
  blockchain: string;
  mintDate: string;
  marketplace: string; // external URL
};

/** Edit directly — bilingual NFT records with external marketplace links. */
export const nfts: Nft[] = [
  {
    id: "silent-witness-01",
    title: { fa: "ناظر خاموش I", en: "Silent Witness I" },
    collection: { fa: "آگاهی موقت", en: "Temporary Consciousness" },
    price: "1.8 ETH",
    blockchain: "Ethereum",
    mintDate: "2025-03-14",
    marketplace: "https://opensea.io/",
  },
  {
    id: "fragments-of-time-04",
    title: { fa: "پاره‌های زمان IV", en: "Fragments of Time IV" },
    collection: { fa: "حافظه‌ی جهان", en: "Memory of the World" },
    price: "0.9 ETH",
    blockchain: "Ethereum",
    mintDate: "2025-06-02",
    marketplace: "https://foundation.app/",
  },
  {
    id: "bronze-breath-02",
    title: { fa: "نَفَس برنز II", en: "Bronze Breath II" },
    collection: { fa: "آگاهی موقت", en: "Temporary Consciousness" },
    price: "2.4 ETH",
    blockchain: "Ethereum",
    mintDate: "2025-09-21",
    marketplace: "https://opensea.io/",
  },
  {
    id: "void-and-form-07",
    title: { fa: "تهی و فرم VII", en: "Void & Form VII" },
    collection: { fa: "حافظه‌ی جهان", en: "Memory of the World" },
    price: "1.2 ETH",
    blockchain: "Polygon",
    mintDate: "2026-01-08",
    marketplace: "https://opensea.io/",
  },
];

import type { Locale } from "@/i18n/routing";

/**
 * Central site configuration. Edit these values directly — no CMS required.
 */
export const site = {
  url: "https://alishirazi.art",
  email: "studio@alishirazi.art",
  // External personal gallery — the "Enter My World" destination.
  galleryUrl: "https://gallery.alishirazi.art",
  // Default social NFT marketplace fallback (per-NFT links override this).
  defaultMarketplace: "https://opensea.io",
  social: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Behance", href: "https://behance.net/" },
    { label: "Foundation", href: "https://foundation.app/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],
} as const;

export const localizedName: Record<Locale, string> = {
  fa: "علی شیرازی شریف",
  en: "Ali Shirazi Sharif",
};

export const localizedRole: Record<Locale, string> = {
  fa: "مجسمه‌ساز و پژوهشگر هنر و فلسفه",
  en: "Contemporary sculptor and researcher of art & philosophy",
};

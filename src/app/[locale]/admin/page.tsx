import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { site } from "@/lib/site";
import {
  getArtworks,
  getJournal,
  getPerspectives,
  getRoadmap,
} from "@/lib/content";
import { AdminShell, type AdminInitial } from "@/components/admin/AdminShell";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();

  const s = (v: unknown) => (v == null ? "" : String(v));

  const initial: AdminInitial = {
    homepage: {
      "home.manifesto": t("home.manifesto"),
      "home.introTitle": t("home.introTitle"),
      "home.introBody": t("home.introBody"),
      "home.featuredTitle": t("home.featuredTitle"),
      "home.galleryTitle": t("home.galleryTitle"),
      "home.galleryBody": t("home.galleryBody"),
    },
    about: {
      "pages.about.intro": t("pages.about.intro"),
      "about.body": "",
    },
    contact: {
      "pages.contact.intro": t("pages.contact.intro"),
      "contact.phone": "",
      "contact.email": site.email,
      "contact.address": "",
    },
    artworks: getArtworks(locale).map((a) => ({
      slug: a.slug,
      title: a.title,
      description: a.description,
      year: s(a.year),
      collection: s(a.collection),
      cover: s(a.cover),
      model: s(a.model),
    })),
    journey: getJournal(locale).map((j) => ({
      slug: j.slug,
      title: j.title,
      date: s(j.date),
      place: s(j.place),
      excerpt: s(j.excerpt),
      photo: s(j.photo),
    })),
    perspectives: getPerspectives(locale).map((p) => ({
      slug: p.slug,
      title: p.title,
      date: s(p.date),
      category: s(p.category),
      excerpt: s(p.excerpt),
      cover: s(p.cover),
    })),
    roadmap: getRoadmap(locale).map((m) => ({
      slug: m.slug,
      title: m.title,
      phase: s(m.phase),
      status: s(m.status),
      description: m.description,
    })),
  };

  return <AdminShell locale={locale} initial={initial} />;
}

import {
  artworks,
  exhibitions,
  perspectives,
  discourses,
  journal,
  roadmap,
  specialProjects,
  pages,
} from "#content";
import type { Locale } from "@/i18n/routing";
import { sortByOrder } from "@/lib/utils";

const byLocale = <T extends { locale: string }>(items: T[], locale: Locale) =>
  items.filter((i) => i.locale === locale);

/* ---------------- Artworks ---------------- */
export function getArtworks(locale: Locale) {
  return sortByOrder(byLocale(artworks, locale));
}
export function getArtwork(locale: Locale, slug: string) {
  return artworks.find((a) => a.locale === locale && a.slug === slug);
}
export function getFeaturedArtworks(locale: Locale, limit = 4) {
  const featured = getArtworks(locale).filter((a) => a.featured);
  return (featured.length ? featured : getArtworks(locale)).slice(0, limit);
}
export function getArtworkCollections(locale: Locale) {
  return Array.from(
    new Set(getArtworks(locale).map((a) => a.collection).filter(Boolean)),
  ) as string[];
}

/* ---------------- Exhibitions ---------------- */
export function getExhibitions(locale: Locale) {
  return byLocale(exhibitions, locale).sort(
    (a, b) => (b.year ?? 0) - (a.year ?? 0) || (a.order ?? 0) - (b.order ?? 0),
  );
}
export function getExhibition(locale: Locale, slug: string) {
  return exhibitions.find((e) => e.locale === locale && e.slug === slug);
}

/* ---------------- Perspectives ---------------- */
export function getPerspectives(locale: Locale) {
  return byLocale(perspectives, locale).sort(
    (a, b) => +new Date(b.date) - +new Date(a.date),
  );
}
export function getPerspective(locale: Locale, slug: string) {
  return perspectives.find((p) => p.locale === locale && p.slug === slug);
}
export function getFeaturedPerspective(locale: Locale) {
  const list = getPerspectives(locale);
  return list.find((p) => p.featured) ?? list[0];
}

/* ---------------- Discourses ---------------- */
export function getDiscourses(locale: Locale) {
  return byLocale(discourses, locale).sort(
    (a, b) => +new Date(b.date) - +new Date(a.date),
  );
}
export function getDiscourse(locale: Locale, slug: string) {
  return discourses.find((d) => d.locale === locale && d.slug === slug);
}

/* ---------------- Journal ---------------- */
export function getJournal(locale: Locale) {
  return byLocale(journal, locale).sort(
    (a, b) => +new Date(b.date) - +new Date(a.date),
  );
}
export function getJournalEntry(locale: Locale, slug: string) {
  return journal.find((j) => j.locale === locale && j.slug === slug);
}

/* ---------------- Roadmap ---------------- */
export function getRoadmap(locale: Locale) {
  return sortByOrder(byLocale(roadmap, locale));
}

/* ---------------- Special Projects ---------------- */
export function getSpecialProjects(locale: Locale) {
  return sortByOrder(byLocale(specialProjects, locale));
}

/* ---------------- Pages (about, etc.) ---------------- */
export function getPage(locale: Locale, slug: string) {
  return pages.find((p) => p.locale === locale && p.slug === slug);
}

/* ---------------- Shared element types ---------------- */
export type Artwork = (typeof artworks)[number];
export type Exhibition = (typeof exhibitions)[number];
export type Perspective = (typeof perspectives)[number];
export type Discourse = (typeof discourses)[number];
export type JournalEntry = (typeof journal)[number];
export type RoadmapMilestone = (typeof roadmap)[number];
export type SpecialProject = (typeof specialProjects)[number];
export type Page = (typeof pages)[number];

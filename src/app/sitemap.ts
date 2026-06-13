import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { site } from "@/lib/site";
import {
  artworks,
  exhibitions,
  perspectives,
  discourses,
  journal,
  specialProjects,
} from "#content";

const staticPaths = [
  "",
  "/artworks",
  "/about",
  "/nft",
  "/exhibitions",
  "/perspectives",
  "/discourses",
  "/journal",
  "/roadmap",
  "/special-projects",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${site.url}/${locale}${p}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: p === "" ? 1 : 0.7,
      });
    }
  }

  const dynamic: { type: string; items: { locale: string; slug: string }[] }[] =
    [
      { type: "artworks", items: artworks },
      { type: "exhibitions", items: exhibitions },
      { type: "perspectives", items: perspectives },
      { type: "discourses", items: discourses },
      { type: "journal", items: journal },
      { type: "special-projects", items: specialProjects },
    ];

  for (const group of dynamic) {
    for (const item of group.items) {
      entries.push({
        url: `${site.url}/${item.locale}/${group.type}/${item.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}

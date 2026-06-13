import { defineConfig, defineCollection, s } from "velite";

/**
 * Content architecture
 * --------------------
 * All content lives in /content as typed MDX. Bilingual content is stored as
 * separate files per locale under: content/<type>/<locale>/<slug>.mdx
 *
 * `s.path()` yields e.g. "artworks/en/eternal-witness" — we split it to derive
 * { locale, slug } so every document is addressable by [locale]/[slug].
 */

const routeFromPath = (path: string) => {
  const parts = path.split("/");
  // [type, locale, ...slug]
  const locale = parts[1] ?? "en";
  const slug = parts.slice(2).join("/");
  return { locale, slug };
};

const mediaImage = s.string().optional(); // local path under /public, e.g. /images/...
const gallery = s.array(s.string()).optional();

const artworks = defineCollection({
  name: "Artwork",
  pattern: "artworks/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      description: s.string(),
      concept: s.string().optional(),
      materials: s.string().optional(),
      dimensions: s.string().optional(),
      year: s.number().optional(),
      collection: s.string().optional(),
      gallery: s.string().optional(),
      cover: mediaImage,
      images: gallery,
      video: s.string().optional(),
      model: s.string().optional(), // /models/foo.glb
      featured: s.boolean().default(false),
      order: s.number().default(0),
      body: s.mdx(),
    })
    .transform((data) => ({ ...data, ...routeFromPath(data.path) })),
});

const exhibitions = defineCollection({
  name: "Exhibition",
  pattern: "exhibitions/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      date: s.string(),
      year: s.number().optional(),
      venue: s.string().optional(),
      city: s.string().optional(),
      description: s.string(),
      cover: mediaImage,
      images: gallery,
      video: s.string().optional(),
      artworks: s.array(s.string()).optional(), // related artwork slugs
      featured: s.boolean().default(false),
      order: s.number().default(0),
      body: s.mdx(),
    })
    .transform((data) => ({ ...data, ...routeFromPath(data.path) })),
});

const perspectives = defineCollection({
  name: "Perspective",
  pattern: "perspectives/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      date: s.string(),
      category: s.enum(["art", "philosophy"]),
      excerpt: s.string(),
      cover: mediaImage,
      readingTime: s.number().optional(),
      featured: s.boolean().default(false),
      order: s.number().default(0),
      body: s.mdx(),
    })
    .transform((data) => ({ ...data, ...routeFromPath(data.path) })),
});

const discourses = defineCollection({
  name: "Discourse",
  pattern: "discourses/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      date: s.string(),
      kind: s.enum(["podcast", "essay", "interview"]).default("podcast"),
      description: s.string(),
      cover: mediaImage,
      audio: s.string().optional(), // /audio/foo.mp3
      duration: s.string().optional(),
      order: s.number().default(0),
      body: s.mdx(), // transcript
    })
    .transform((data) => ({ ...data, ...routeFromPath(data.path) })),
});

const journal = defineCollection({
  name: "JournalEntry",
  pattern: "journal/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      date: s.string(),
      place: s.string().optional(),
      photo: mediaImage,
      images: gallery,
      excerpt: s.excerpt({ length: 240 }),
      order: s.number().default(0),
      body: s.mdx(),
    })
    .transform((data) => ({ ...data, ...routeFromPath(data.path) })),
});

const roadmap = defineCollection({
  name: "RoadmapMilestone",
  pattern: "roadmap/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      phase: s.string(), // e.g. "2026" or "Horizon I"
      status: s.enum(["done", "active", "future"]).default("future"),
      description: s.string(),
      order: s.number().default(0),
      body: s.mdx().optional(),
    })
    .transform((data) => ({ ...data, ...routeFromPath(data.path) })),
});

const specialProjects = defineCollection({
  name: "SpecialProject",
  pattern: "special-projects/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      kind: s.string().optional(), // "Collaboration", "Limited release"...
      date: s.string().optional(),
      description: s.string(),
      cover: mediaImage,
      cta: s.string().optional(),
      ctaHref: s.string().optional(),
      order: s.number().default(0),
      body: s.mdx(),
    })
    .transform((data) => ({ ...data, ...routeFromPath(data.path) })),
});

const pages = defineCollection({
  name: "Page",
  pattern: "pages/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      body: s.mdx(),
    })
    .transform((data) => ({ ...data, ...routeFromPath(data.path) })),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: {
    artworks,
    exhibitions,
    perspectives,
    discourses,
    journal,
    roadmap,
    specialProjects,
    pages,
  },
});

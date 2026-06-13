/** Primary navigation map. `key` resolves to messages.nav.<key>. */
export const navItems = [
  { key: "artworks", href: "/artworks" },
  { key: "about", href: "/about" },
  { key: "nft", href: "/nft" },
  { key: "exhibitions", href: "/exhibitions" },
  { key: "perspectives", href: "/perspectives" },
  { key: "discourses", href: "/discourses" },
  { key: "journal", href: "/journal" },
  { key: "roadmap", href: "/roadmap" },
  { key: "special", href: "/special-projects" },
  { key: "contact", href: "/contact" },
] as const;

export type NavKey = (typeof navItems)[number]["key"];

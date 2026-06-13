# Ali Shirazi Sharif — Digital Universe

A museum-grade, bilingual (Persian RTL / English LTR) digital archive for the
contemporary sculptor **Ali Shirazi Sharif**. Not a portfolio — a living archive,
a philosophical space and the central platform of the artist's brand.

Built to remain **fast, self-hosted and resilient for deployment inside Iran**.

---

## Tech stack

| Concern        | Choice                                             |
| -------------- | -------------------------------------------------- |
| Framework      | Next.js 16 (App Router) + TypeScript               |
| Styling        | Tailwind CSS v4 (CSS-first `@theme`)               |
| Content        | **MDX + Velite** typed collections (no CMS, no DB) |
| i18n           | next-intl — localized URLs `/fa/…`, `/en/…`        |
| Motion         | Framer Motion + Lenis (no GSAP)                    |
| 3D             | React Three Fiber + Drei (artwork pages only)      |
| SEO            | Metadata API + JSON-LD via `schema-dts`            |
| Fonts          | **Self-hosted** Vazirmatn + Cormorant (`/public/fonts`) |

All critical assets (fonts, images, video, 3D models) are served locally. No
runtime dependency on third-party CDNs.

---

## Project structure

```
content/            # All editable content as MDX (per type, per locale)
  artworks/<locale>/<slug>.mdx
  exhibitions/ perspectives/ discourses/ journal/ roadmap/ special-projects/ pages/
messages/           # UI strings: fa.json, en.json
public/fonts/       # Self-hosted woff2
public/images/      # Local imagery (optional — falls back to procedural art)
public/models/      # GLB/GLTF sculptures (optional — falls back to procedural 3D)
src/
  app/[locale]/     # Routes (home, artworks, about, nft, exhibitions, …)
  components/        # ui / layout / home / artwork / nft / journal / …
  i18n/              # routing, request, navigation
  lib/               # content helpers, site config, nfts, utils
velite.config.ts    # Typed content schemas
```

> Velite compiles `content/**` into `.velite/` (imported as `#content`). This runs
> automatically before `dev` and `build` (`predev` / `prebuild` scripts).

---

## Editing content (no code required)

- **Artworks / exhibitions / articles / journal / …** — add an `.mdx` file under
  the matching `content/<type>/<locale>/` folder. Frontmatter is type-checked by Velite.
- **NFTs** — edit `src/lib/nfts.ts` (structured records with external marketplace links).
- **UI strings** — edit `messages/fa.json` and `messages/en.json`.
- **Site config** (email, gallery URL, socials) — edit `src/lib/site.ts`.
- **Real media** — drop files into `public/images/...` / `public/models/...` and
  reference them from frontmatter (`cover`, `images`, `model`). Until then the site
  renders elegant procedural marble/bronze placeholders, so it is always buildable.
- **3D sculptures** — drop a `.glb`/`.gltf` into `public/models/` and set
  `model: /models/<file>.glb` in the artwork frontmatter, then pass it to the viewer.

---

## Local development (Iran-ready)

The repo ships with `.npmrc` pointing at the **Liara npm mirror**:

```
registry=https://package-mirror.liara.ir/repository/npm/
```

```bash
npm install        # uses the mirror automatically
npm run dev        # http://localhost:3000  → redirects to /fa
npm run build      # production build (runs Velite first)
npm run start      # serve the production build
```

To use the global registry instead, comment the `registry` line in `.npmrc`.

---

## Deployment with Docker (Iran-ready)

A multi-stage `Dockerfile` is included and uses Next.js `output: "standalone"`
for a small production image. Pull the base image through the Liara Docker mirror
when Docker Hub is unreachable:

```bash
# /etc/docker/daemon.json → { "registry-mirrors": ["https://docker-mirror.liara.ir"] }

docker build -t ali-shirazi .
docker run -p 3000:3000 ali-shirazi
```

For Debian-based images, point apt at the Iranian mirrors:

```
http://linux-mirror.liara.ir/repository/debian/
http://linux-mirror.liara.ir/repository/debian-security/
```

---

## Performance & accessibility

- 3D is isolated to artwork detail pages and lazy/Suspense-loaded.
- Manual gallery lighting (no external HDR/CDN) in the 3D viewer.
- `prefers-reduced-motion` disables Lenis and all entrance animations.
- Self-hosted fonts with `font-display: swap` and preloading.
- Semantic HTML, skip-link, keyboard-navigable controls, proper `lang`/`dir`.

---

## Analytics (optional)

Per the resilience policy, prefer self-hosted **Plausible** or **Umami**. None is
bundled by default to avoid external tracking dependencies.

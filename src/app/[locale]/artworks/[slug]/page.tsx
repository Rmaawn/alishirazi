import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { VisualArtwork, WithContext } from "schema-dts";
import { artworks } from "#content";
import type { Locale } from "@/i18n/routing";
import { getArtwork } from "@/lib/content";
import { site, localizedName } from "@/lib/site";
import { Container } from "@/components/ui/primitives";
import { ArtLink } from "@/components/ui/primitives";
import { Viewer3D } from "@/components/artwork/Viewer3D";
import { MDXContent } from "@/components/ui/MDXContent";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return artworks.map((a) => ({ locale: a.locale, slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const art = getArtwork(locale as Locale, slug);
  if (!art) return {};
  return {
    title: art.title,
    description: art.description,
    openGraph: {
      title: art.title,
      description: art.description,
      type: "article",
      images: art.cover ? [art.cover] : ["/images/og/default.svg"],
    },
  };
}

function toneFor(materials?: string): "marble" | "bronze" | "stone" {
  const m = (materials ?? "").toLowerCase();
  if (m.includes("bronze") || m.includes("برنز")) return "bronze";
  if (m.includes("concrete") || m.includes("بتن") || m.includes("travertine"))
    return "stone";
  return "marble";
}

export default async function ArtworkDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const art = getArtwork(locale, slug);
  if (!art) notFound();
  const t = await getTranslations("common");

  const meta = [
    [t("year"), art.year?.toString()],
    [t("materials"), art.materials],
    [t("dimensions"), art.dimensions],
    [t("collection"), art.collection],
    [t("gallery"), art.gallery],
  ].filter(([, v]) => v) as [string, string][];

  const jsonLd: WithContext<VisualArtwork> = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: art.title,
    description: art.description,
    artMedium: art.materials,
    dateCreated: art.year?.toString(),
    artform: "Sculpture",
    creator: { "@type": "Person", name: localizedName[locale] },
    url: `${site.url}/${locale}/artworks/${art.slug}`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Container className="pt-32 md:pt-40">
        <ArtLink href="/artworks">{t("viewAll")}</ArtLink>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Primary visual: a real 3D model when present, otherwise the cover
              image. 3D is optional — most works are image-only. */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            {art.model ? (
              <>
                <Viewer3D modelUrl={art.model} tone={toneFor(art.materials)} />
                <p className="mt-3 text-center text-xs text-warm/70">
                  {t("view3d")}
                </p>
              </>
            ) : (
              <SmartImage
                src={art.cover}
                alt={art.title}
                tone={toneFor(art.materials)}
                seed={1}
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="aspect-square w-full rounded-2xl"
              />
            )}
          </div>

          <div>
            <h1 className="font-display text-balance text-[clamp(2.2rem,5vw,4rem)] leading-[1.04] text-stone">
              {art.title}
            </h1>
            {art.concept && (
              <p className="mt-4 text-lg italic text-bronze">{art.concept}</p>
            )}
            <p className="mt-6 max-w-prose text-pretty text-lg leading-relaxed text-warm">
              {art.description}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-warm/10 pt-8">
              {meta.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-widest text-bronze">
                    {k}
                  </dt>
                  <dd className="mt-1 text-stone">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Curatorial text */}
        <Reveal className="mt-24">
          <div className="prose-art mx-auto">
            <MDXContent code={art.body} />
          </div>
        </Reveal>

        {/* Image plates */}
        {art.images && art.images.length > 0 && (
          <div className="mt-24 grid gap-6 sm:grid-cols-2">
            {art.images.map((src, i) => (
              <SmartImage
                key={src}
                src={src}
                alt={`${art.title} — ${i + 1}`}
                seed={i + 2}
                tone={toneFor(art.materials)}
                className="aspect-[4/3] w-full rounded-xl"
              />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}

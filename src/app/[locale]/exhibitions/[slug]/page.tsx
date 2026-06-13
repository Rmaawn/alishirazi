import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { ExhibitionEvent, WithContext } from "schema-dts";
import { exhibitions } from "#content";
import type { Locale } from "@/i18n/routing";
import { getExhibition } from "@/lib/content";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { Container, ArtLink } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import { MDXContent } from "@/components/ui/MDXContent";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return exhibitions.map((e) => ({ locale: e.locale, slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const ex = getExhibition(locale as Locale, slug);
  if (!ex) return {};
  return { title: ex.title, description: ex.description };
}

export default async function ExhibitionDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const ex = getExhibition(locale, slug);
  if (!ex) notFound();
  const t = await getTranslations("common");

  const plates = ex.images?.length ? ex.images : [undefined, undefined, undefined];

  const jsonLd: WithContext<ExhibitionEvent> = {
    "@context": "https://schema.org",
    "@type": "ExhibitionEvent",
    name: ex.title,
    description: ex.description,
    startDate: ex.date,
    location: {
      "@type": "Place",
      name: ex.venue ?? ex.city ?? "",
      address: ex.city,
    },
    url: `${site.url}/${locale}/exhibitions/${ex.slug}`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      {/* Hero */}
      <section className="relative h-[60svh] min-h-[420px] overflow-hidden">
        <SmartImage
          src={ex.cover}
          alt={ex.title}
          tone="stone"
          seed={5}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <Container className="absolute inset-x-0 bottom-0 pb-12">
          <span className="text-xs uppercase tracking-widest text-bronze">
            {[ex.venue, ex.city].filter(Boolean).join(" · ")} ·{" "}
            {formatDate(ex.date, locale)}
          </span>
          <h1 className="font-display mt-3 max-w-3xl text-balance text-[clamp(2.4rem,6vw,5rem)] leading-[1.03] text-stone">
            {ex.title}
          </h1>
        </Container>
      </section>

      <Container className="py-20 md:py-28">
        <ArtLink href="/exhibitions">{t("viewAll")}</ArtLink>

        <Reveal className="mt-10">
          <div className="prose-art mx-auto">
            <p className="lead text-xl text-stone">{ex.description}</p>
            <MDXContent code={ex.body} />
          </div>
        </Reveal>

        {/* Documentation plates */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plates.map((src, i) => (
            <SmartImage
              key={i}
              src={src}
              alt={`${ex.title} — ${i + 1}`}
              tone={i % 2 ? "stone" : "marble"}
              seed={i + 6}
              className="aspect-[4/3] w-full rounded-xl"
            />
          ))}
        </div>
      </Container>
    </>
  );
}

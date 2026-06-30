import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Article, WithContext } from "schema-dts";
import { perspectives } from "#content";
import type { Locale } from "@/i18n/routing";
import { getPerspective } from "@/lib/content";
import { site, localizedName } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { Container, ArtLink } from "@/components/ui/primitives";
import { MDXContent } from "@/components/ui/MDXContent";
import { SmartImage } from "@/components/ui/SmartImage";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return perspectives.map((p) => ({ locale: p.locale, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getPerspective(locale as Locale, slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    openGraph: { title: p.title, description: p.excerpt, type: "article" },
  };
}

export default async function PerspectiveDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const p = getPerspective(locale, slug);
  if (!p) notFound();
  const t = await getTranslations();

  const jsonLd: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    inLanguage: locale,
    author: { "@type": "Person", name: localizedName[locale] },
    url: `${site.url}/${locale}/perspectives/${p.slug}`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Container className="pt-32 md:pt-44">
        <ArtLink href="/perspectives">{t("nav.perspectives")}</ArtLink>

        <header className="mx-auto mt-10 max-w-3xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-bronze">
            {t(`categories.${p.category}`)} · {formatDate(p.date, locale)}
          </span>
          <h1 className="font-display mt-5 text-balance text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05] text-stone">
            {p.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-warm">
            {p.excerpt}
          </p>
        </header>

        {/* Featured image — the article cover */}
        <SmartImage
          src={p.cover}
          alt={p.title}
          tone="graphite"
          seed={3}
          priority
          sizes="(max-width: 1024px) 100vw, 64rem"
          className="mx-auto mt-12 aspect-[16/9] w-full max-w-5xl rounded-3xl"
        />

        <div className="mx-auto mt-16 h-px w-24 bg-bronze/40" />

        <article className="prose-art mx-auto mt-16 pb-10">
          <MDXContent code={p.body} />
        </article>
      </Container>
    </>
  );
}

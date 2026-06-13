import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { specialProjects } from "#content";
import type { Locale } from "@/i18n/routing";
import { getSpecialProjects } from "@/lib/content";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { Container, ArtLink, ExternalButton } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import { MDXContent } from "@/components/ui/MDXContent";

export function generateStaticParams() {
  return specialProjects.map((p) => ({ locale: p.locale, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getSpecialProjects(locale as Locale).find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.description };
}

export default async function SpecialProjectDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const p = getSpecialProjects(locale).find((x) => x.slug === slug);
  if (!p) notFound();
  const t = await getTranslations();

  return (
    <Container className="pt-32 md:pt-44">
      <ArtLink href="/special-projects">{t("nav.special")}</ArtLink>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="aspect-[4/5] overflow-hidden rounded-2xl">
          <SmartImage
            src={p.cover}
            alt={p.title}
            tone="bronze"
            seed={2}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-full w-full"
          />
        </div>

        <div>
          {p.kind && (
            <span className="text-xs uppercase tracking-widest text-gold">
              {p.kind}
              {p.date ? ` · ${formatDate(p.date, locale)}` : ""}
            </span>
          )}
          <h1 className="font-display mt-3 text-balance text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] text-stone">
            {p.title}
          </h1>
          <p className="mt-5 text-pretty text-lg text-warm">{p.description}</p>

          <div className="prose-art mt-8">
            <MDXContent code={p.body} />
          </div>

          {p.ctaHref && (
            <div className="mt-10">
              <ExternalButton href={p.ctaHref}>
                {p.cta ?? t("common.discover")}
              </ExternalButton>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}

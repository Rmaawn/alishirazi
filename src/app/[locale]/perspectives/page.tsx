import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getPerspectives, getFeaturedPerspective } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import { PerspectivesList } from "@/components/perspectives/PerspectivesList";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.perspectives" });
  return { title: t("title"), description: t("intro") };
}

export default async function PerspectivesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const featured = getFeaturedPerspective(locale);
  const all = getPerspectives(locale);
  const rest = all.filter((p) => p.slug !== featured?.slug);

  return (
    <>
      <PageHeader
        eyebrow={t("pages.perspectives.title")}
        title={t("pages.perspectives.title")}
        intro={t("pages.perspectives.intro")}
      />

      {featured && (
        <Container className="py-14">
          <Link
            href={`/perspectives/${featured.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-warm/10 md:grid-cols-2"
          >
            <div className="aspect-[16/11] overflow-hidden md:aspect-auto">
              <SmartImage
                src={featured.cover}
                alt={featured.title}
                tone="graphite"
                seed={1}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full transition-transform duration-[1.3s] group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 md:p-14">
              <Eyebrow>{t("pages.perspectives.featured")}</Eyebrow>
              <h2 className="font-display text-3xl text-stone md:text-4xl">
                {featured.title}
              </h2>
              <p className="text-pretty text-warm">{featured.excerpt}</p>
              <span className="text-xs uppercase tracking-widest text-bronze">
                {formatDate(featured.date, locale)}
              </span>
            </div>
          </Link>
        </Container>
      )}

      <Container className="py-10 md:py-16">
        <PerspectivesList items={rest} locale={locale} />
      </Container>
    </>
  );
}

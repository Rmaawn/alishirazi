import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getDiscourses } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { Play } from "@/components/ui/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.discourses" });
  return { title: t("title"), description: t("intro") };
}

export default async function DiscoursesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const items = getDiscourses(locale);

  return (
    <>
      <PageHeader
        eyebrow={t("pages.discourses.title")}
        title={t("pages.discourses.title")}
        intro={t("pages.discourses.intro")}
      />
      <Container className="py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.06}>
              <Link
                href={`/discourses/${d.slug}`}
                className="group flex gap-5 rounded-2xl border border-warm/10 p-4 transition-colors hover:border-bronze/40"
              >
                <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl">
                  <SmartImage
                    src={d.cover}
                    alt={d.title}
                    tone="graphite"
                    seed={i + 2}
                    sizes="120px"
                    className="h-full w-full"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-stone backdrop-blur transition-colors group-hover:bg-gold group-hover:text-ink">
                      <Play className="h-4 w-4" />
                    </span>
                  </span>
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-xs uppercase tracking-widest text-bronze">
                    {formatDate(d.date, locale)}
                    {d.duration ? ` · ${d.duration}` : ""}
                  </span>
                  <h3 className="font-display mt-1 text-2xl text-stone group-hover:text-gold">
                    {d.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-warm">
                    {d.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}

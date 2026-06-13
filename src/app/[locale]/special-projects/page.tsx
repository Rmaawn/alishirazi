import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getSpecialProjects } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.special" });
  return { title: t("title"), description: t("intro") };
}

export default async function SpecialProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const projects = getSpecialProjects(locale);

  return (
    <>
      <PageHeader
        eyebrow={t("pages.special.title")}
        title={t("pages.special.title")}
        intro={t("pages.special.intro")}
        align="center"
      />

      <Container className="py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link
                href={`/special-projects/${p.slug}`}
                className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl border border-warm/10"
              >
                <SmartImage
                  src={p.cover}
                  alt={p.title}
                  tone={i % 2 ? "bronze" : "graphite"}
                  seed={i + 1}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="absolute inset-0 h-full w-full transition-transform duration-[1.4s] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <div className="relative p-8 md:p-10">
                  {p.kind && (
                    <span className="text-xs uppercase tracking-widest text-gold">
                      {p.kind}
                      {p.date ? ` · ${formatDate(p.date, locale)}` : ""}
                    </span>
                  )}
                  <h3 className="font-display mt-3 text-3xl text-stone">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-prose text-pretty text-warm">
                    {p.description}
                  </p>
                  <span className="mt-5 inline-block text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100">
                    {t("common.discover")} →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}

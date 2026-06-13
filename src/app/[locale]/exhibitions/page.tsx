import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getExhibitions } from "@/lib/content";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { Container, Eyebrow, ExternalButton, SectionHeading } from "@/components/ui/primitives";
import { Sculpture } from "@/components/ui/Sculpture";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.exhibitions" });
  return { title: t("title"), description: t("intro") };
}

export default async function ExhibitionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const exhibitions = getExhibitions(locale);

  return (
    <>
      {/* SECTION ONE — Gallery promotion */}
      <section className="relative grain flex min-h-[88svh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Sculpture tone="bronze" seed={2} pedestal={false} className="h-full w-full opacity-50" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_50%,rgba(14,14,13,0.55),rgba(14,14,13,0.96))]" />
        <Container className="relative z-10 text-center">
          <Eyebrow className="justify-center">{t("home.galleryEyebrow")}</Eyebrow>
          <h1 className="font-display mx-auto mt-6 max-w-4xl text-balance text-[clamp(2.8rem,7vw,6.5rem)] leading-[1.0] text-stone">
            {t("home.galleryTitle")}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-warm">
            {t("home.galleryBody")}
          </p>
          <div className="mt-10 flex justify-center">
            <ExternalButton href={site.galleryUrl}>
              {t("common.enterMyWorld")}
            </ExternalButton>
          </div>
        </Container>
      </section>

      {/* SECTION TWO — Archive */}
      <Container className="py-24 md:py-32">
        <SectionHeading
          eyebrow={t("pages.exhibitions.title")}
          title={t("pages.exhibitions.archiveTitle")}
        />

        <div className="mt-16 space-y-20">
          {exhibitions.map((ex, i) => (
            <Reveal key={ex.slug}>
              <Link
                href={`/exhibitions/${ex.slug}`}
                className={`group grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                  i % 2 === 1 ? "md:[&>figure]:order-2" : ""
                }`}
              >
                <figure className="aspect-[16/11] overflow-hidden rounded-2xl">
                  <SmartImage
                    src={ex.cover}
                    alt={ex.title}
                    tone="stone"
                    seed={i + 2}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full transition-transform duration-[1.3s] group-hover:scale-[1.04]"
                  />
                </figure>
                <div>
                  <span className="text-xs uppercase tracking-widest text-bronze">
                    {[ex.venue, ex.city].filter(Boolean).join(" · ")} ·{" "}
                    {formatDate(ex.date, locale)}
                  </span>
                  <h3 className="font-display mt-3 text-3xl text-stone md:text-4xl">
                    {ex.title}
                  </h3>
                  <p className="mt-4 max-w-prose text-pretty text-warm">
                    {ex.description}
                  </p>
                  <span className="mt-6 inline-block text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100">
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

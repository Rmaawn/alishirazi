import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getPage } from "@/lib/content";
import { localizedRole } from "@/lib/site";
import { Container, Eyebrow, ArtButton } from "@/components/ui/primitives";
import { Sculpture } from "@/components/ui/Sculpture";
import { MDXContent } from "@/components/ui/MDXContent";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.about" });
  return { title: t("title"), description: t("intro") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const page = getPage(locale, "about");
  if (!page) notFound();

  return (
    <>
      {/* Cinematic opening */}
      <section className="relative grain flex min-h-[70svh] items-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-end opacity-60">
          <div className="h-[80%] w-[40vw] min-w-[280px]">
            <Sculpture tone="marble" seed={3} pedestal={false} className="h-full w-full" />
          </div>
        </div>
        <div className="veil-portrait absolute inset-0" />
        <Container className="relative z-10">
          <Eyebrow>{t("pages.about.title")}</Eyebrow>
          <h1 className="font-display mt-5 max-w-3xl text-balance text-[clamp(2.4rem,6vw,5rem)] leading-[1.03] text-stone">
            {t("home.introTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-warm">
            {localizedRole[locale]}
          </p>
        </Container>
      </section>

      {/* Narrative */}
      <Container className="py-24 md:py-32">
        <Reveal>
          <div className="prose-art mx-auto">
            <MDXContent code={page.body} />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-14 flex max-w-[42rem] justify-start border-t border-warm/10 pt-10">
            <ArtButton href="/contact" variant="solid">
              {t("nav.contact")}
            </ArtButton>
          </div>
        </Reveal>
      </Container>
    </>
  );
}

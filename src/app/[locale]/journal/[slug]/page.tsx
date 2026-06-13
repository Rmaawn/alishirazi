import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { journal } from "#content";
import type { Locale } from "@/i18n/routing";
import { getJournalEntry } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Container, ArtLink } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import { MDXContent } from "@/components/ui/MDXContent";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return journal.map((j) => ({ locale: j.locale, slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const j = getJournalEntry(locale as Locale, slug);
  if (!j) return {};
  return { title: j.title, description: j.excerpt };
}

export default async function JournalDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const j = getJournalEntry(locale, slug);
  if (!j) notFound();
  const t = await getTranslations("nav");

  return (
    <Container className="pt-32 md:pt-44">
      <ArtLink href="/journal">{t("journal")}</ArtLink>

      <article className="mx-auto mt-10 max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-bronze">
          {formatDate(j.date, locale)}
          {j.place ? ` · ${j.place}` : ""}
        </span>
        <h1 className="font-display mt-4 text-balance text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] text-stone">
          {j.title}
        </h1>

        <div className="mt-10 aspect-[16/10] overflow-hidden rounded-2xl">
          <SmartImage
            src={j.photo}
            alt={j.title}
            tone="marble"
            seed={3}
            priority
            sizes="(max-width: 768px) 100vw, 800px"
            className="h-full w-full"
          />
        </div>

        <div className="prose-art mt-12">
          <MDXContent code={j.body} />
        </div>

        {j.images && j.images.length > 0 && (
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {j.images.map((src, i) => (
              <Reveal key={src} delay={i * 0.05}>
                <SmartImage
                  src={src}
                  alt={`${j.title} — ${i + 1}`}
                  tone="stone"
                  seed={i + 4}
                  className="aspect-[4/3] w-full rounded-xl"
                />
              </Reveal>
            ))}
          </div>
        )}
      </article>
    </Container>
  );
}

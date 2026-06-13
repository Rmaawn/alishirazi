import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { discourses } from "#content";
import type { Locale } from "@/i18n/routing";
import { getDiscourse } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Container, ArtLink, Eyebrow } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import { MDXContent } from "@/components/ui/MDXContent";
import { AudioPlayer } from "@/components/discourse/AudioPlayer";

export function generateStaticParams() {
  return discourses.map((d) => ({ locale: d.locale, slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const d = getDiscourse(locale as Locale, slug);
  if (!d) return {};
  return { title: d.title, description: d.description };
}

export default async function DiscourseDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const d = getDiscourse(locale, slug);
  if (!d) notFound();
  const t = await getTranslations("common");

  return (
    <Container className="pt-32 md:pt-44">
      <ArtLink href="/discourses">{t("listen")}</ArtLink>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="aspect-square overflow-hidden rounded-2xl">
            <SmartImage
              src={d.cover}
              alt={d.title}
              tone="graphite"
              seed={4}
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-full w-full"
            />
          </div>
          <div className="mt-5">
            <AudioPlayer src={d.audio} />
          </div>
        </div>

        <div>
          <span className="text-xs uppercase tracking-widest text-bronze">
            {formatDate(d.date, locale)}
            {d.duration ? ` · ${d.duration}` : ""}
          </span>
          <h1 className="font-display mt-3 text-balance text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] text-stone">
            {d.title}
          </h1>
          <p className="mt-5 text-pretty text-lg text-warm">{d.description}</p>

          <div className="mt-10">
            <Eyebrow>{t("transcript")}</Eyebrow>
            <div className="prose-art mt-6">
              <MDXContent code={d.body} />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

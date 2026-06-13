import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getRoadmap } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const statusStyle: Record<string, string> = {
  done: "border-gold bg-gold",
  active: "border-bronze bg-bronze animate-pulse",
  future: "border-warm/40 bg-transparent",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.roadmap" });
  return { title: t("title"), description: t("intro") };
}

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const milestones = getRoadmap(locale);

  const statusLabel = (s: string) =>
    s === "done"
      ? t("pages.roadmap.statusDone")
      : s === "active"
        ? t("pages.roadmap.statusActive")
        : t("pages.roadmap.statusFuture");

  return (
    <>
      <PageHeader
        eyebrow={t("pages.roadmap.title")}
        title={t("pages.roadmap.title")}
        intro={t("pages.roadmap.intro")}
      />

      <Container className="py-20 md:py-28">
        <ol className="relative mx-auto max-w-3xl">
          {/* vertical line */}
          <span className="absolute bottom-0 top-2 start-[7px] w-px bg-gradient-to-b from-bronze via-warm/30 to-transparent" />

          {milestones.map((m, i) => (
            <li key={m.slug} className="relative ps-12 pb-16 last:pb-0">
              <Reveal delay={i * 0.05}>
                <span
                  className={cn(
                    "absolute start-0 top-1.5 h-4 w-4 rounded-full border-2",
                    statusStyle[m.status] ?? statusStyle.future,
                  )}
                />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-2xl text-gold">
                    {m.phase}
                  </span>
                  <span className="text-[0.7rem] uppercase tracking-widest text-bronze">
                    {statusLabel(m.status)}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-3xl text-stone">
                  {m.title}
                </h3>
                <p className="mt-3 max-w-prose text-pretty text-warm">
                  {m.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}

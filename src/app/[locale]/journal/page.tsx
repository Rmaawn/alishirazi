import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getJournal } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { JournalBook } from "@/components/journal/JournalBook";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.journal" });
  return { title: t("title"), description: t("intro") };
}

export default async function JournalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("pages.journal");
  const entries = getJournal(locale);

  return (
    <>
      <PageHeader
        eyebrow={t("title")}
        title={t("title")}
        intro={t("intro")}
        align="center"
      />
      <Container className="py-16 md:py-24">
        <JournalBook entries={entries} locale={locale} />
      </Container>
    </>
  );
}

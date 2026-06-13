import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { NftWall } from "@/components/nft/NftWall";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.nft" });
  return { title: t("title"), description: t("intro") };
}

export default async function NftPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("pages.nft");

  return (
    <>
      <PageHeader
        eyebrow={t("title")}
        title={t("title")}
        intro={t("intro")}
        align="center"
      />
      <Container className="py-16 md:py-24">
        <NftWall />
      </Container>
    </>
  );
}

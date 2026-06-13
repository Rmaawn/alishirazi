import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getArtworks, getArtworkCollections } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { ArtworkGallery } from "@/components/artwork/ArtworkGallery";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.artworks" });
  return { title: t("title"), description: t("intro") };
}

export default async function ArtworksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("pages.artworks");

  const artworks = getArtworks(locale);
  const collections = getArtworkCollections(locale);

  return (
    <>
      <PageHeader eyebrow={t("title")} title={t("title")} intro={t("intro")} />
      <Container className="py-16 md:py-24">
        <ArtworkGallery artworks={artworks} collections={collections} />
      </Container>
    </>
  );
}

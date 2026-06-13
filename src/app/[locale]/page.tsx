import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Person, WithContext } from "schema-dts";
import type { Locale } from "@/i18n/routing";
import {
  getFeaturedArtworks,
  getExhibitions,
  getPerspectives,
  getJournal,
  getRoadmap,
  getSpecialProjects,
} from "@/lib/content";
import { nfts } from "@/lib/nfts";
import { site, localizedName, localizedRole } from "@/lib/site";
import { formatDate } from "@/lib/utils";

import { Hero } from "@/components/home/Hero";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import {
  Container,
  SectionHeading,
  ArtLink,
  ArtButton,
  ExternalButton,
  Eyebrow,
} from "@/components/ui/primitives";
import { ArtworkCard } from "@/components/artwork/ArtworkCard";
import { NftFrame } from "@/components/nft/NftFrame";
import { Sculpture } from "@/components/ui/Sculpture";
import { SmartImage } from "@/components/ui/SmartImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();

  const featured = getFeaturedArtworks(locale, 3);
  const exhibitions = getExhibitions(locale).slice(0, 1);
  const perspectives = getPerspectives(locale).slice(0, 2);
  const journal = getJournal(locale).slice(0, 3);
  const roadmap = getRoadmap(locale).slice(0, 3);
  const special = getSpecialProjects(locale).slice(0, 2);
  const previewNfts = nfts.slice(0, 3);

  const person: WithContext<Person> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: localizedName[locale],
    jobTitle: localizedRole[locale],
    url: `${site.url}/${locale}`,
    sameAs: site.social.map((s) => s.href),
    email: site.email,
  };

  return (
    <>
      <JsonLd data={person} />
      <Hero />

      {/* ---------- Intro / About gateway ---------- */}
      <Container className="py-28 md:py-40">
        <div className="grid items-center gap-14 md:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow>{t("home.introEyebrow")}</Eyebrow>
            <Reveal>
              <h2 className="font-display mt-5 text-balance text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.08] text-stone">
                {t("home.introTitle")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-warm">
                {t("home.introBody")}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-9">
                <ArtButton href="/about">{t("nav.about")}</ArtButton>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="aspect-[3/4] w-full">
              <Sculpture tone="bronze" seed={1} className="h-full w-full rounded-2xl" />
            </div>
          </Reveal>
        </div>
      </Container>

      {/* ---------- Featured artworks ---------- */}
      <section className="border-t border-warm/10 bg-charcoal py-28 md:py-36">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={t("home.featuredEyebrow")}
              title={t("home.featuredTitle")}
            />
            <ArtLink href="/artworks">{t("common.viewAll")}</ArtLink>
          </div>
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((art, i) => (
              <Reveal key={art.slug} delay={i * 0.06}>
                <ArtworkCard artwork={art} index={i} />
              </Reveal>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ---------- Exhibitions highlight ---------- */}
      {exhibitions[0] && (
        <Container className="py-28 md:py-36">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={t("home.exhibitionsEyebrow")}
              title={t("home.exhibitionsTitle")}
            />
            <ArtLink href="/exhibitions">{t("common.viewAll")}</ArtLink>
          </div>
          <Reveal>
            <Link
              href={`/exhibitions/${exhibitions[0].slug}`}
              className="group mt-14 grid overflow-hidden rounded-2xl border border-warm/10 md:grid-cols-2"
            >
              <div className="aspect-[16/10] overflow-hidden md:aspect-auto">
                <SmartImage
                  src={exhibitions[0].cover}
                  alt={exhibitions[0].title}
                  tone="stone"
                  seed={4}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full transition-transform duration-[1.2s] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 md:p-14">
                <span className="text-xs uppercase tracking-widest text-bronze">
                  {exhibitions[0].city} · {formatDate(exhibitions[0].date, locale)}
                </span>
                <h3 className="font-display text-3xl text-stone md:text-4xl">
                  {exhibitions[0].title}
                </h3>
                <p className="text-pretty text-warm">{exhibitions[0].description}</p>
              </div>
            </Link>
          </Reveal>
        </Container>
      )}

      {/* ---------- NFT preview ---------- */}
      <section className="relative border-y border-warm/10 bg-[#0b0b0a] py-28 md:py-36">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={t("home.nftEyebrow")}
              title={t("home.nftTitle")}
            />
            <ArtLink href="/nft">{t("common.viewAll")}</ArtLink>
          </div>
          <p className="mt-6 max-w-xl text-warm">{t("home.nftBody")}</p>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {previewNfts.map((nft, i) => (
              <NftFrame key={nft.id} nft={nft} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Perspectives ---------- */}
      <Container className="py-28 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t("home.perspectivesEyebrow")}
            title={t("home.perspectivesTitle")}
          />
          <ArtLink href="/perspectives">{t("common.viewAll")}</ArtLink>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-warm/10 bg-warm/10 md:grid-cols-2">
          {perspectives.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link
                href={`/perspectives/${p.slug}`}
                className="group flex h-full flex-col gap-4 bg-ink p-8 transition-colors hover:bg-charcoal md:p-12"
              >
                <span className="text-xs uppercase tracking-widest text-bronze">
                  {t(`pages.perspectives.title`)} · {formatDate(p.date, locale)}
                </span>
                <h3 className="font-display text-2xl text-stone md:text-3xl">
                  {p.title}
                </h3>
                <p className="text-pretty text-warm">{p.excerpt}</p>
                <span className="mt-auto pt-4 text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  {t("common.readMore")} →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* ---------- Journal ---------- */}
      <section className="border-t border-warm/10 bg-charcoal py-28 md:py-36">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={t("home.journalEyebrow")}
              title={t("home.journalTitle")}
            />
            <ArtLink href="/journal">{t("common.viewAll")}</ArtLink>
          </div>
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
            {journal.map((j, i) => (
              <Reveal key={j.slug} delay={i * 0.06}>
                <Link href={`/journal/${j.slug}`} className="group block">
                  <div className="aspect-[5/4] overflow-hidden rounded-xl">
                    <SmartImage
                      src={j.photo}
                      alt={j.title}
                      tone="marble"
                      seed={i + 5}
                      sizes="(max-width: 768px) 90vw, 30vw"
                      className="h-full w-full transition-transform duration-[1.2s] group-hover:scale-[1.05]"
                    />
                  </div>
                  <p className="mt-4 text-xs uppercase tracking-widest text-bronze">
                    {formatDate(j.date, locale)}
                  </p>
                  <h3 className="font-display mt-1 text-xl text-stone group-hover:text-gold">
                    {j.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ---------- Roadmap preview ---------- */}
      <Container className="py-28 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t("home.roadmapEyebrow")}
            title={t("home.roadmapTitle")}
          />
          <ArtLink href="/roadmap">{t("common.viewAll")}</ArtLink>
        </div>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-warm/10 bg-warm/10 md:grid-cols-3">
          {roadmap.map((m, i) => (
            <li key={m.slug} className="bg-ink p-8 md:p-10">
              <span className="font-display text-5xl text-warm-dark">
                0{i + 1}
              </span>
              <p className="mt-4 text-xs uppercase tracking-widest text-bronze">
                {m.phase}
              </p>
              <h3 className="font-display mt-2 text-2xl text-stone">{m.title}</h3>
              <p className="mt-3 text-sm text-warm">{m.description}</p>
            </li>
          ))}
        </ol>
      </Container>

      {/* ---------- Special projects ---------- */}
      {special.length > 0 && (
        <section className="border-t border-warm/10 bg-charcoal py-28 md:py-36">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow={t("home.specialEyebrow")}
                title={t("home.specialTitle")}
              />
              <ArtLink href="/special-projects">{t("common.viewAll")}</ArtLink>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {special.map((sp, i) => (
                <Reveal key={sp.slug} delay={i * 0.08}>
                  <Link
                    href={`/special-projects/${sp.slug}`}
                    className="group flex h-full flex-col justify-between gap-8 rounded-2xl border border-warm/10 p-8 transition-colors hover:border-bronze/40 md:p-12"
                  >
                    <div>
                      {sp.kind && (
                        <span className="text-xs uppercase tracking-widest text-bronze">
                          {sp.kind}
                        </span>
                      )}
                      <h3 className="font-display mt-3 text-2xl text-stone md:text-3xl">
                        {sp.title}
                      </h3>
                      <p className="mt-3 text-pretty text-warm">
                        {sp.description}
                      </p>
                    </div>
                    <span className="text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100">
                      {t("common.discover")} →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ---------- Gallery promotion: Enter My World ---------- */}
      <section className="relative grain overflow-hidden py-32 md:py-48">
        <div className="absolute inset-0 -z-10 bronze-sheen opacity-[0.12]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_50%,transparent,rgba(14,14,13,0.9))]" />
        <Container className="text-center">
          <Eyebrow className="justify-center">{t("home.galleryEyebrow")}</Eyebrow>
          <Reveal>
            <h2 className="font-display mx-auto mt-6 max-w-3xl text-balance text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.02] text-stone">
              {t("home.galleryTitle")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-warm">
              {t("home.galleryBody")}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex justify-center">
              <ExternalButton href={site.galleryUrl}>
                {t("common.enterMyWorld")}
              </ExternalButton>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { ContactForm, NewsletterForm } from "@/components/contact/ContactForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.contact" });
  return { title: t("title"), description: t("intro") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("pages.contact");

  return (
    <>
      <PageHeader eyebrow={t("title")} title={t("title")} intro={t("intro")} />

      <Container className="py-16 md:py-24">
        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          <ContactForm />

          <div className="flex flex-col gap-12">
            <div>
              <Eyebrow>{t("email")}</Eyebrow>
              <a
                href={`mailto:${site.email}`}
                className="font-display mt-3 block text-2xl text-stone transition-colors hover:text-gold"
              >
                {site.email}
              </a>
            </div>

            <div>
              <Eyebrow>{t("social")}</Eyebrow>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-warm transition-colors hover:text-gold"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-warm/15 p-7">
              <h3 className="font-display text-xl text-stone">
                {t("newsletterTitle")}
              </h3>
              <p className="mt-2 text-sm text-warm">{t("newsletterBody")}</p>
              <div className="mt-5">
                <NewsletterForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

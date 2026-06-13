import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { navItems } from "@/lib/nav";
import { site } from "@/lib/site";

export async function Footer() {
  const t = await getTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 border-t border-warm/10 bg-charcoal">
      <div className="container-art grid gap-14 py-20 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-display text-2xl text-stone">{t("brand.name")}</p>
          <p className="mt-2 text-sm text-bronze">{t("brand.role")}</p>
          <p className="mt-6 text-sm leading-relaxed text-warm">
            {t("footer.tagline")}
          </p>
        </div>

        <nav className="flex flex-col gap-3">
          <p className="eyebrow mb-2">{t("footer.explore")}</p>
          {navItems.slice(0, 6).map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-sm text-warm transition-colors hover:text-gold"
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <p className="eyebrow mb-2">{t("footer.connect")}</p>
          <a
            href={`mailto:${site.email}`}
            className="text-sm text-warm transition-colors hover:text-gold"
          >
            {site.email}
          </a>
          {site.social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-warm transition-colors hover:text-gold"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="container-art flex flex-col gap-2 border-t border-warm/10 py-6 text-xs text-warm/70 sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {year} {t("brand.name")}. {t("footer.rights")}
        </span>
        <span className="tracking-widest">STUDIO · ARCHIVE · UNIVERSE</span>
      </div>
    </footer>
  );
}

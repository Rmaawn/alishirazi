"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { LangSwitcher } from "./LangSwitcher";
import { Menu, Close } from "@/components/ui/icons";

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled
          ? "border-b border-warm/10 bg-ink/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="container-art flex h-[var(--h)] items-center justify-between [--h:4.5rem] md:[--h:5.5rem]">
        <Link
          href="/"
          className="font-display text-lg tracking-wide text-stone transition-colors hover:text-gold md:text-xl"
        >
          {t("brand.name")}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.slice(0, 7).map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "relative text-[0.82rem] tracking-wide transition-colors hover:text-stone",
                  active ? "text-gold" : "text-warm",
                )}
              >
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <LangSwitcher className="hidden sm:flex" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t(open ? "a11y.close" : "a11y.menu")}
            aria-expanded={open}
            className="text-stone transition-colors hover:text-gold lg:hidden"
          >
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 grain bg-ink lg:hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("a11y.close")}
              className="absolute end-5 top-6 text-stone hover:text-gold"
            >
              <Close className="h-7 w-7" />
            </button>
            <nav className="container-art flex h-full flex-col justify-center gap-1">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.key}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    className="font-display block py-2 text-3xl text-stone transition-colors hover:text-gold"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8">
                <LangSwitcher />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

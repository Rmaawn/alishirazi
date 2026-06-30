"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

export function ContactForm() {
  const t = useTranslations("pages.contact");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const message = String(data.get("message") ?? "");
    const contact = phone ? `${email} · ${phone}` : email;
    const body = encodeURIComponent(`${message}\n\n— ${name} (${contact})`);
    const subject = encodeURIComponent(`Studio enquiry — ${name}`);
    // No external API; uses the visitor's own mail client.
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-warm/25 bg-transparent px-5 py-3.5 text-stone placeholder:text-warm/50 focus:border-gold focus:outline-none transition-colors";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <input name="name" required placeholder={t("name")} className={field} />
      <input
        name="email"
        type="email"
        required
        placeholder={t("email")}
        className={field}
      />
      <input
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder={t("phone")}
        className={field}
      />
      <textarea
        name="message"
        required
        rows={5}
        placeholder={t("message")}
        className={`${field} resize-none`}
      />
      <button
        type="submit"
        className="mt-2 rounded-full bg-stone px-7 py-3.5 text-sm uppercase tracking-wider text-ink transition-colors hover:bg-gold"
      >
        {sent ? "✓" : t("send")}
      </button>
    </form>
  );
}

export function NewsletterForm() {
  const t = useTranslations("pages.contact");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        placeholder={t("email")}
        className="w-full rounded-full border border-warm/25 bg-transparent px-5 py-3 text-stone placeholder:text-warm/50 focus:border-gold focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full border border-warm/40 px-6 py-3 text-sm uppercase tracking-wider text-stone transition-colors hover:border-gold hover:text-gold"
      >
        {done ? "✓" : t("subscribe")}
      </button>
    </form>
  );
}

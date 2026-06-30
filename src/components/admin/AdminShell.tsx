"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ABOUT_FIELDS,
  ARTWORK_FIELDS,
  CONTACT_FIELDS,
  HOMEPAGE_FIELDS,
  JOURNEY_FIELDS,
  PERSPECTIVE_FIELDS,
  ROADMAP_FIELDS,
  SECTION_LABELS,
  type SectionId,
} from "@/lib/admin/config";
import { TextSectionEditor, CollectionEditor } from "./editors";
import { ColorSettings } from "./ColorSettings";

type Values = Record<string, string>;

export interface AdminInitial {
  homepage: Values;
  about: Values;
  contact: Values;
  artworks: Values[];
  journey: Values[];
  perspectives: Values[];
  roadmap: Values[];
}

const ORDER: SectionId[] = [
  "homepage",
  "about",
  "artworks",
  "journey",
  "perspectives",
  "roadmap",
  "contact",
  "colors",
];

export function AdminShell({
  locale,
  initial,
}: {
  locale: string;
  initial: AdminInitial;
}) {
  const router = useRouter();
  const [active, setActive] = useState<SectionId>("homepage");

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push(`/${locale}/admin/login`);
    router.refresh();
  }

  return (
    <div className="container-art pt-28 pb-24 md:pt-36">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">پنل مدیریت</p>
          <h1 className="font-display mt-2 text-3xl text-stone md:text-4xl">
            مدیریت محتوا
          </h1>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-full border border-warm/30 px-5 py-2.5 text-sm text-warm transition-colors hover:border-gold hover:text-gold"
        >
          خروج
        </button>
      </div>

      <p className="mt-4 rounded-xl border border-gold/25 bg-gold/5 p-4 text-sm leading-relaxed text-warm">
        تغییرات روی همین مرورگر و دستگاه ذخیره می‌شوند (بدون سرور/دیتابیس). برای
        انتشار عمومی و دائمی، از هر بخش «خروجی» بگیرید و فایل را در پروژه قرار
        دهید.
      </p>

      {/* Tabs */}
      <div className="mt-8 flex gap-2 overflow-x-auto border-b border-warm/10 pb-3">
        {ORDER.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
              active === id
                ? "bg-gold/15 text-gold"
                : "text-warm hover:text-stone"
            }`}
          >
            {SECTION_LABELS[id]}
          </button>
        ))}
      </div>

      <div className="mt-10 max-w-3xl">
        <h2 className="font-display mb-6 text-2xl text-stone">
          {SECTION_LABELS[active]}
        </h2>

        {active === "homepage" && (
          <TextSectionEditor
            sectionId="homepage"
            fields={HOMEPAGE_FIELDS}
            initialValues={initial.homepage}
          />
        )}
        {active === "about" && (
          <TextSectionEditor
            sectionId="about"
            fields={ABOUT_FIELDS}
            initialValues={initial.about}
          />
        )}
        {active === "contact" && (
          <TextSectionEditor
            sectionId="contact"
            fields={CONTACT_FIELDS}
            initialValues={initial.contact}
          />
        )}
        {active === "artworks" && (
          <CollectionEditor
            sectionId="artworks"
            fields={ARTWORK_FIELDS}
            initialItems={initial.artworks}
          />
        )}
        {active === "journey" && (
          <CollectionEditor
            sectionId="journey"
            fields={JOURNEY_FIELDS}
            initialItems={initial.journey}
          />
        )}
        {active === "perspectives" && (
          <CollectionEditor
            sectionId="perspectives"
            fields={PERSPECTIVE_FIELDS}
            initialItems={initial.perspectives}
          />
        )}
        {active === "roadmap" && (
          <CollectionEditor
            sectionId="roadmap"
            fields={ROADMAP_FIELDS}
            initialItems={initial.roadmap}
          />
        )}
        {active === "colors" && <ColorSettings />}
      </div>
    </div>
  );
}

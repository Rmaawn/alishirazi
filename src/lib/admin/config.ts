/**
 * Admin configuration — drives the generic editors and the colour panel.
 * All labels are in Persian so a non-technical user can manage the site.
 */

export type FieldType = "text" | "textarea" | "image" | "date" | "select";

export interface FieldDef {
  key: string;
  label: string;
  help?: string;
  type: FieldType;
  options?: { value: string; label: string }[];
}

/* ----------------------------- Colour tokens ----------------------------- */

export type ThemeMode = "dark" | "light";

export interface ColorToken {
  /** CSS variable name without the `--` prefix, e.g. "color-ink". */
  token: string;
  label: string;
  help: string;
  dark: string;
  light: string;
}

export const COLOR_TOKENS: ColorToken[] = [
  {
    token: "color-ink",
    label: "پس‌زمینه اصلی",
    help: "رنگ پس‌زمینه‌ی کل سایت.",
    dark: "#0e0e0d",
    light: "#f7f4ec",
  },
  {
    token: "color-charcoal",
    label: "پس‌زمینه بخش‌های متناوب",
    help: "پس‌زمینه‌ی بخش‌هایی که با رنگ کمی متفاوت از بقیه جدا می‌شوند.",
    dark: "#16140f",
    light: "#efe9dc",
  },
  {
    token: "color-graphite",
    label: "سطوح برجسته",
    help: "کارت‌ها و سطوح کمی بالاتر از پس‌زمینه.",
    dark: "#211e18",
    light: "#e6dfce",
  },
  {
    token: "color-stone",
    label: "متن اصلی",
    help: "رنگ اصلی نوشته‌ها و عنوان‌ها.",
    dark: "#f4f1ea",
    light: "#1b1813",
  },
  {
    token: "color-marble",
    label: "سطح روشن / مرمر",
    help: "سطوح بسیار روشن و دکمه‌های پررنگ.",
    dark: "#fbfaf6",
    light: "#ffffff",
  },
  {
    token: "color-ivory",
    label: "متن نقل‌قول",
    help: "رنگ نقل‌قول‌ها و متن‌های تأکیدی.",
    dark: "#efe9dc",
    light: "#2a2620",
  },
  {
    token: "color-warm",
    label: "متن کم‌رنگ",
    help: "متن‌های فرعی و توضیحی.",
    dark: "#8a857c",
    light: "#6c655a",
  },
  {
    token: "color-warm-dark",
    label: "متن کم‌رنگ تیره‌تر",
    help: "متن فرعی روی سطوح روشن.",
    dark: "#4b473f",
    light: "#4b473f",
  },
  {
    token: "color-warm-faint",
    label: "حاشیه‌های محو",
    help: "خطوط جداکننده و حاشیه‌های بسیار کم‌رنگ.",
    dark: "#2a2620",
    light: "#d9d2c3",
  },
  {
    token: "color-bronze",
    label: "رنگ تأکید (برنز)",
    help: "رنگ تأکیدی اصلی؛ تیترهای کوچک و برچسب‌ها.",
    dark: "#9a7b4f",
    light: "#876740",
  },
  {
    token: "color-bronze-deep",
    label: "برنز تیره",
    help: "نسخه‌ی تیره‌ترِ رنگ برنز.",
    dark: "#6f5634",
    light: "#6f5634",
  },
  {
    token: "color-gold",
    label: "رنگ طلایی",
    help: "لینک‌ها، حالت فعال و درخشش‌ها.",
    dark: "#c9a86a",
    light: "#9c7733",
  },
  {
    token: "color-surface-deep",
    label: "سطوح بسیار تیره",
    help: "پس‌زمینه‌ی بخش‌های ویژه و نمایشگر سه‌بعدی.",
    dark: "#0b0b0a",
    light: "#efe9dc",
  },
  {
    token: "color-surface-book",
    label: "بدنه‌ی کتاب",
    help: "رنگ جلد و بدنه‌ی کتاب بخش Journey.",
    dark: "#13110d",
    light: "#e7dfce",
  },
];

/* --------------------------- Text sections ------------------------------- */
/** key is the next-intl message path used to seed the current value. */

export const HOMEPAGE_FIELDS: FieldDef[] = [
  { key: "home.manifesto", label: "متن مانیفست", type: "textarea", help: "پاراگراف اصلی صفحه‌ی نخست." },
  { key: "home.introTitle", label: "عنوان معرفی", type: "text" },
  { key: "home.introBody", label: "متن معرفی", type: "textarea" },
  { key: "home.featuredTitle", label: "عنوان آثار برگزیده", type: "text" },
  { key: "home.galleryTitle", label: "عنوان دعوت به گالری", type: "text" },
  { key: "home.galleryBody", label: "متن دعوت به گالری", type: "textarea" },
];

export const ABOUT_FIELDS: FieldDef[] = [
  { key: "pages.about.intro", label: "خلاصه‌ی صفحه درباره", type: "textarea" },
  { key: "about.body", label: "متن کامل صفحه درباره", type: "textarea", help: "متن اصلی صفحه‌ی درباره (به‌صورت Markdown)." },
];

export const CONTACT_FIELDS: FieldDef[] = [
  { key: "pages.contact.intro", label: "متن معرفی تماس", type: "textarea" },
  { key: "contact.phone", label: "شماره تلفن", type: "text", help: "شماره‌ای که در صفحه‌ی تماس نمایش داده می‌شود." },
  { key: "contact.email", label: "ایمیل", type: "text" },
  { key: "contact.address", label: "نشانی / استودیو", type: "text" },
];

/* ------------------------- Collection sections --------------------------- */

export const ARTWORK_FIELDS: FieldDef[] = [
  { key: "title", label: "عنوان اثر", type: "text" },
  { key: "description", label: "توضیح کوتاه", type: "textarea" },
  { key: "year", label: "سال", type: "text" },
  { key: "collection", label: "مجموعه", type: "text" },
  { key: "cover", label: "تصویر شاخص", type: "image", help: "تصویر اصلی اثر." },
  { key: "model", label: "آدرس مدل سه‌بعدی (اختیاری)", type: "text", help: "مثل /models/foo.glb — اختیاری است." },
];

export const JOURNEY_FIELDS: FieldDef[] = [
  { key: "title", label: "عنوان", type: "text" },
  { key: "date", label: "تاریخ", type: "date" },
  { key: "place", label: "مکان", type: "text" },
  { key: "excerpt", label: "خلاصه", type: "textarea" },
  { key: "photo", label: "تصویر صفحه", type: "image" },
];

export const PERSPECTIVE_FIELDS: FieldDef[] = [
  { key: "title", label: "عنوان مقاله", type: "text" },
  { key: "date", label: "تاریخ", type: "date" },
  {
    key: "category",
    label: "دسته",
    type: "select",
    options: [
      { value: "art", label: "هنر" },
      { value: "philosophy", label: "فلسفه" },
    ],
  },
  { key: "excerpt", label: "خلاصه", type: "textarea" },
  { key: "cover", label: "تصویر شاخص (الزامی)", type: "image", help: "کاور مقاله؛ حتماً یک تصویر انتخاب کنید." },
];

export const ROADMAP_FIELDS: FieldDef[] = [
  { key: "title", label: "عنوان مرحله", type: "text" },
  { key: "phase", label: "دوره", type: "text", help: "مثل ۱۴۰۳ یا Horizon I." },
  {
    key: "status",
    label: "وضعیت",
    type: "select",
    options: [
      { value: "done", label: "محقق‌شده" },
      { value: "active", label: "در جریان" },
      { value: "future", label: "پیشِ رو" },
    ],
  },
  { key: "description", label: "توضیح", type: "textarea" },
];

export type SectionId =
  | "homepage"
  | "about"
  | "artworks"
  | "journey"
  | "perspectives"
  | "roadmap"
  | "contact"
  | "colors";

export const SECTION_LABELS: Record<SectionId, string> = {
  homepage: "صفحه اصلی",
  about: "درباره",
  artworks: "آثار (ArtWork)",
  journey: "Journey",
  perspectives: "دیدگاه‌ها",
  roadmap: "نقشه راه",
  contact: "تماس",
  colors: "رنگ‌ها",
};

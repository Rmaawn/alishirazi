// Generates bilingual MDX content under /content. Run: node scripts/gen-content.mjs
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "content");

function fm(obj) {
  const lines = Object.entries(obj)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => {
      if (typeof v === "number" || typeof v === "boolean") return `${k}: ${v}`;
      if (Array.isArray(v)) return `${k}: ${JSON.stringify(v)}`;
      return `${k}: ${JSON.stringify(v)}`;
    });
  return `---\n${lines.join("\n")}\n---\n`;
}

async function doc(type, locale, slug, frontmatter, body) {
  const dir = join(ROOT, type, locale);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, `${slug}.mdx`), fm(frontmatter) + "\n" + body + "\n", "utf8");
}

/* ============================ ARTWORKS ============================ */
const artworks = [
  {
    slug: "eternal-witness",
    order: 1,
    featured: true,
    year: 2023,
    model: true,
    en: {
      title: "Eternal Witness",
      description: "A figure caught between presence and disappearance — consciousness rendered in stone.",
      materials: "Carrara marble, oxidised bronze",
      dimensions: "180 × 60 × 55 cm",
      collection: "Temporary Consciousness",
      concept: "On the observer who only passes through.",
      body: `Eternal Witness began as a question: what remains of an awareness once it has passed?\n\nThe form rises like a held breath — neither wholly figure nor wholly abstraction. Its surface keeps the memory of the chisel, the hesitation of the hand. I wanted the marble to feel **temporary**, as if it might dissolve back into light.\n\n> A sculpture is not an object; it is an instrument for making the unseen visible.\n\nStanding before it, the viewer becomes the thing the work was waiting for.`,
    },
    fa: {
      title: "ناظر ابدی",
      description: "پیکره‌ای میان حضور و ناپدیدی — آگاهی، تراش‌خورده در سنگ.",
      materials: "مرمر کارارا، برنز اکسیدشده",
      dimensions: "۱۸۰ × ۶۰ × ۵۵ سانتی‌متر",
      collection: "آگاهی موقت",
      concept: "درباره‌ی ناظری که تنها از این جهان عبور می‌کند.",
      body: `«ناظر ابدی» با یک پرسش آغاز شد: از یک آگاهی، پس از گذر، چه باقی می‌ماند؟\n\nفرم مانند نفسی حبس‌شده برمی‌خیزد؛ نه کاملاً پیکره و نه کاملاً انتزاع. سطح اثر، حافظه‌ی قلم و تردید دست را در خود نگه داشته است. می‌خواستم مرمر **موقتی** به نظر برسد، گویی هر لحظه ممکن است دوباره در نور حل شود.\n\n> مجسمه یک شیء نیست؛ ابزاری است برای مرئی‌ساختن نادیدنی‌ها.\n\nبیننده، ایستاده در برابر اثر، خودْ همان چیزی می‌شود که اثر در انتظارش بوده است.`,
    },
  },
  {
    slug: "fragments-of-time",
    order: 2,
    featured: true,
    year: 2022,
    en: {
      title: "Fragments of Time",
      description: "Broken planes reassembled into a single ascending gesture.",
      materials: "Travertine, steel",
      dimensions: "210 × 70 × 70 cm",
      collection: "Memory of the World",
      concept: "Every event is built of countless hidden layers.",
      body: `Time does not arrive whole. It reaches us in fragments — a gesture, a loss, a sudden understanding.\n\nThis work gathers those fragments and lets them lean on one another until they stand. The seams are deliberate; the wound is part of the form.`,
    },
    fa: {
      title: "پاره‌های زمان",
      description: "صفحاتی شکسته که در یک حرکت روبه‌بالا، دوباره گرد هم می‌آیند.",
      materials: "تراورتن، فولاد",
      dimensions: "۲۱۰ × ۷۰ × ۷۰ سانتی‌متر",
      collection: "حافظه‌ی جهان",
      concept: "هر رویداد از لایه‌های پنهانِ بی‌شمار ساخته شده است.",
      body: `زمان یکپارچه از راه نمی‌رسد. در پاره‌ها به ما می‌رسد — یک حرکت، یک فقدان، یک فهم ناگهانی.\n\nاین اثر آن پاره‌ها را گرد می‌آورد و می‌گذارد بر یکدیگر تکیه کنند تا بایستند. درزها عامدانه‌اند؛ زخم، بخشی از فرم است.`,
    },
  },
  {
    slug: "bronze-breath",
    order: 3,
    featured: true,
    year: 2024,
    en: {
      title: "Bronze Breath",
      description: "A hollow form holding the shape of an exhale.",
      materials: "Cast bronze, patina",
      dimensions: "140 × 90 × 50 cm",
      collection: "Temporary Consciousness",
      concept: "Filling empty space — and perhaps, empty time.",
      body: `If a sculpture can give meaning to empty space, perhaps it can also fill time.\n\nBronze Breath is mostly absence: a cavity shaped by what is no longer there. The patina was grown slowly, the way a memory darkens and deepens.`,
    },
    fa: {
      title: "نَفَس برنز",
      description: "فرمی تهی که شکل یک بازدم را در خود نگه داشته است.",
      materials: "برنز ریخته‌گری‌شده، پاتینا",
      dimensions: "۱۴۰ × ۹۰ × ۵۰ سانتی‌متر",
      collection: "آگاهی موقت",
      concept: "پُرکردن فضای خالی — و شاید، زمان خالی.",
      body: `اگر مجسمه بتواند به فضای خالی معنا ببخشد، شاید بتواند زمان را نیز پُر کند.\n\n«نَفَس برنز» بیشتر غیاب است: حفره‌ای که با آنچه دیگر نیست شکل گرفته. پاتینا به‌آرامی رشد کرده، همان‌گونه که یک خاطره تیره و عمیق می‌شود.`,
    },
  },
  {
    slug: "void-and-form",
    order: 4,
    featured: false,
    year: 2021,
    en: {
      title: "Void & Form",
      description: "The dialogue between what is carved and what is left.",
      materials: "Concrete, gold leaf",
      dimensions: "95 × 95 × 30 cm",
      collection: "Memory of the World",
      concept: "Civilisation advances; the inner human lags behind.",
      body: `We have refined our tools far beyond ourselves. The same hand that once raised a sword now raises something subtler — yet the impulse remains.\n\nVoid & Form sets a rough concrete mass against a single seam of gold: the distance between what we build and what we have become.`,
    },
    fa: {
      title: "تهی و فرم",
      description: "گفت‌وگو میان آنچه تراشیده می‌شود و آنچه باقی می‌ماند.",
      materials: "بتن، ورق طلا",
      dimensions: "۹۵ × ۹۵ × ۳۰ سانتی‌متر",
      collection: "حافظه‌ی جهان",
      concept: "تمدن پیش می‌رود؛ انسانِ درونی عقب می‌ماند.",
      body: `ابزارهایمان را بسیار فراتر از خودمان پالوده‌ایم. همان دستی که روزگاری شمشیر می‌افراشت، امروز چیزی ظریف‌تر برمی‌افرازد — اما انگیزه همان است.\n\n«تهی و فرم» توده‌ای خشن از بتن را در برابر تنها درزی از طلا می‌نشاند: فاصله‌ی میان آنچه می‌سازیم و آنچه شده‌ایم.`,
    },
  },
];

/* ============================ EXHIBITIONS ============================ */
const exhibitions = [
  {
    slug: "silent-matter",
    order: 1,
    featured: true,
    year: 2024,
    date: "2024-10-12",
    en: {
      title: "Silent Matter",
      venue: "Dastan Gallery",
      city: "Tehran",
      description: "A solo exhibition gathering eight works around the theme of temporary consciousness.",
      body: `Silent Matter brought together eight sculptures developed over three years.\n\nThe gallery was kept deliberately dim, each work lit as if remembering itself. Visitors moved slowly, in near silence — which was, in a way, the true subject of the show.`,
    },
    fa: {
      title: "مادّه‌ی خاموش",
      venue: "گالری دستان",
      city: "تهران",
      description: "نمایشگاهی انفرادی، گردآمده‌ی هشت اثر حول مضمون آگاهی موقت.",
      body: `«مادّه‌ی خاموش» هشت مجسمه را که طی سه سال شکل گرفته بودند، گرد هم آورد.\n\nفضای گالری عامدانه کم‌نور نگه داشته شده بود؛ هر اثر چنان روشن می‌شد که گویی خود را به یاد می‌آورد. بازدیدکنندگان آرام و در سکوتی نزدیک حرکت می‌کردند — و این، به‌نوعی، موضوع حقیقی نمایشگاه بود.`,
    },
  },
  {
    slug: "between-worlds",
    order: 2,
    featured: false,
    year: 2023,
    date: "2023-05-03",
    en: {
      title: "Between Worlds",
      venue: "Contemporary Sculpture Biennial",
      city: "Istanbul",
      description: "A group exhibition exploring the threshold between physical and digital sculpture.",
      body: `Between Worlds paired physical casts with their digital counterparts, shown side by side.\n\nIt was the first time I exhibited a sculpture and its tokenised twin together — a quiet argument that the two need not be enemies.`,
    },
    fa: {
      title: "میان جهان‌ها",
      venue: "دوسالانه‌ی مجسمه‌ی معاصر",
      city: "استانبول",
      description: "نمایشگاهی گروهی در کاوش آستانه‌ی میان مجسمه‌ی فیزیکی و دیجیتال.",
      body: `«میان جهان‌ها» قالب‌های فیزیکی را در کنار همتاهای دیجیتالشان، شانه‌به‌شانه به نمایش گذاشت.\n\nنخستین‌بار بود که یک مجسمه و دوقلوی توکن‌شده‌اش را با هم نشان می‌دادم — استدلالی آرام بر اینکه این دو لزوماً دشمن یکدیگر نیستند.`,
    },
  },
];

/* ============================ PERSPECTIVES ============================ */
const perspectives = [
  {
    slug: "on-making-the-unseen-visible",
    order: 1,
    featured: true,
    category: "art",
    date: "2025-02-10",
    en: {
      title: "On Making the Unseen Visible",
      excerpt: "Why I believe sculpture is less about matter than about attention.",
      body: `Every object in the world carries a function, whether or not anyone notices it.\n\nThe sculptor's task, as I understand it, is one of attention: to look long enough at an ordinary event that its hidden layers begin to surface, and then to give those layers a body.`,
    },
    fa: {
      title: "درباره‌ی مرئی‌ساختن نادیدنی",
      excerpt: "چرا باور دارم مجسمه بیش از آنکه درباره‌ی مادّه باشد، درباره‌ی توجه است.",
      body: `هر شیء در جهان کارکردی دارد، چه کسی متوجهش بشود چه نشود.\n\nوظیفه‌ی مجسمه‌ساز، آن‌گونه که من می‌فهمم، وظیفه‌ی توجه است: آن‌قدر به یک رویداد عادی نگریستن که لایه‌های پنهانش آشکار شوند، و سپس به آن لایه‌ها تن بخشیدن.`,
    },
  },
  {
    slug: "tools-have-grown-faster-than-us",
    order: 2,
    featured: false,
    category: "philosophy",
    date: "2025-04-22",
    en: {
      title: "Our Tools Have Grown Faster Than Us",
      excerpt: "A reflection on technological progress and inner growth.",
      body: `Humanity's instruments have advanced astonishingly. Our inner growth has not kept pace.\n\nArt, for me, is one path toward that real progress — a way of catching up with the tools we have made.`,
    },
    fa: {
      title: "ابزارهای ما تندتر از خودمان رشد کرده‌اند",
      excerpt: "تأملی درباره‌ی پیشرفت تکنولوژیک و رشد درونی.",
      body: `ابزارهای بشر به‌شکل خیره‌کننده‌ای پیشرفته‌اند. رشد درونی ما اما همگام نبوده است.\n\nهنر، برای من، یکی از مسیرهای رسیدن به آن پیشرفت واقعی است — راهی برای رساندن خود به ابزارهایی که ساخته‌ایم.`,
    },
  },
  {
    slug: "a-cosmopolitan-eye",
    order: 3,
    featured: false,
    category: "art",
    date: "2025-09-30",
    en: {
      title: "A Cosmopolitan Eye, A Middle-Eastern Root",
      excerpt: "On belonging to a place and to all of humankind at once.",
      body: `My gaze is rooted in the Middle East, yet my love is for humankind as a whole.\n\nThese are not in tension. The deeper one belongs to a particular soil, the more clearly one can speak to everyone standing on the earth.`,
    },
    fa: {
      title: "چشمی جهان‌وطن، ریشه‌ای خاورمیانه‌ای",
      excerpt: "درباره‌ی تعلق هم‌زمان به یک مکان و به همه‌ی بشریت.",
      body: `نگاه من ریشه در خاورمیانه دارد، اما عشقم به تمام بشریت است.\n\nاین دو در تضاد نیستند. هرچه عمیق‌تر به خاکی خاص تعلق داشته باشی، روشن‌تر می‌توانی با همه‌ی ایستادگان بر زمین سخن بگویی.`,
    },
  },
];

/* ============================ DISCOURSES ============================ */
const discourses = [
  {
    slug: "the-observer",
    order: 1,
    kind: "podcast",
    date: "2025-03-01",
    duration: "32:14",
    en: {
      title: "The Observer",
      description: "An audio essay on consciousness as a temporary guest of the universe.",
      body: `In this first audio essay I think aloud about what it means to be a brief consciousness — a guest who is given a short window to see, understand and share.`,
    },
    fa: {
      title: "ناظر",
      description: "جستاری صوتی درباره‌ی آگاهی، به‌مثابه میهمانی موقت در هستی.",
      body: `در این نخستین جستار صوتی، با صدای بلند می‌اندیشم به اینکه آگاهیِ کوتاه‌بودن چه معنایی دارد — میهمانی که پنجره‌ای کوتاه برای دیدن، فهمیدن و به اشتراک‌گذاشتن به او داده شده است.`,
    },
  },
  {
    slug: "matter-and-memory",
    order: 2,
    kind: "interview",
    date: "2025-07-18",
    duration: "48:50",
    en: {
      title: "Matter & Memory",
      description: "A conversation on why bronze remembers and marble forgets.",
      body: `A studio conversation about materials as carriers of memory, and about the strange afterlife of objects.`,
    },
    fa: {
      title: "مادّه و حافظه",
      description: "گفت‌وگویی درباره‌ی اینکه چرا برنز به یاد می‌آورد و مرمر فراموش می‌کند.",
      body: `گفت‌وگویی در کارگاه، درباره‌ی متریال‌ها به‌مثابه حاملان حافظه، و درباره‌ی زندگیِ پس از مرگِ عجیبِ اشیاء.`,
    },
  },
];

/* ============================ JOURNAL ============================ */
const journal = [
  {
    slug: "first-light-in-the-studio",
    order: 1,
    date: "2025-01-09",
    en: {
      title: "First Light in the Studio",
      place: "Studio, Tehran",
      body: `This morning the light fell across the unfinished marble exactly as I had hoped. I stood for a long time before touching anything.\n\nSome days the work is only this: to be present, and to wait.`,
    },
    fa: {
      title: "نخستین نور در کارگاه",
      place: "کارگاه، تهران",
      body: `امروز صبح، نور دقیقاً همان‌گونه که امید داشتم بر مرمر ناتمام افتاد. مدت‌ها پیش از آنکه چیزی را لمس کنم، ایستادم.\n\nبعضی روزها کار فقط همین است: حاضر بودن، و انتظار کشیدن.`,
    },
  },
  {
    slug: "a-bee-and-an-apple-tree",
    order: 2,
    date: "2025-05-20",
    en: {
      title: "A Bee and an Apple Tree",
      place: "Garden",
      body: `The bee makes honey; the apple tree gives fruit in its season — indifferent to whether a passerby benefits from the shade or the fruit.\n\nI keep returning to this. I, too, have a small and honest duty.`,
    },
    fa: {
      title: "یک زنبور و یک درخت سیب",
      place: "باغ",
      body: `زنبور عسل می‌سازد؛ درخت سیب در موعد خود میوه می‌دهد — فارغ از آنکه رهگذری از سایه یا میوه بهره ببرد یا نه.\n\nبارها به این بازمی‌گردم. من نیز وظیفه‌ای کوچک و صادقانه دارم.`,
    },
  },
  {
    slug: "a-few-megabytes-of-eternity",
    order: 3,
    date: "2025-11-02",
    en: {
      title: "A Few Megabytes of Eternity",
      place: "Late night",
      body: `Tonight I wondered whether a few megabytes of digital space, holding a work of art, might gain a value beyond their physical nature.\n\nThe metaverse need not be an enemy of the chisel. It can be another room in the same house.`,
    },
    fa: {
      title: "چند مگابایت از ابدیت",
      place: "پاسی از شب",
      body: `امشب اندیشیدم که آیا چند مگابایت فضای دیجیتال، با در بر داشتن یک اثر هنری، می‌تواند ارزشی فراتر از ماهیت فیزیکی‌اش بیابد.\n\nمتاورس لازم نیست دشمن قلمِ تراش باشد. می‌تواند اتاقی دیگر در همان خانه باشد.`,
    },
  },
];

/* ============================ ROADMAP ============================ */
const roadmap = [
  {
    slug: "2024-foundations",
    order: 1,
    phase: "2024",
    status: "done",
    en: { title: "Foundations", description: "Establishing the studio practice and the Temporary Consciousness series." },
    fa: { title: "بنیان‌ها", description: "استقرار رویه‌ی کارگاه و آغاز مجموعه‌ی «آگاهی موقت»." },
  },
  {
    slug: "2025-the-archive",
    order: 2,
    phase: "2025",
    status: "active",
    en: { title: "The Living Archive", description: "Building this digital universe and documenting every work and exhibition." },
    fa: { title: "آرشیو زنده", description: "ساخت این جهان دیجیتال و مستندسازی هر اثر و نمایشگاه." },
  },
  {
    slug: "2026-digital-bodies",
    order: 3,
    phase: "2026",
    status: "future",
    en: { title: "Digital Bodies", description: "Releasing sculpture as 3D and tokenised works across digital worlds." },
    fa: { title: "پیکرهای دیجیتال", description: "انتشار مجسمه‌ها به‌صورت آثار سه‌بُعدی و توکن‌شده در جهان‌های دیجیتال." },
  },
  {
    slug: "horizon-the-collective",
    order: 4,
    phase: "Horizon",
    status: "future",
    en: { title: "Toward the Collective", description: "Collaborations, residencies and a permanent space for contemplation." },
    fa: { title: "به‌سوی جمع", description: "همکاری‌ها، اقامت‌های هنری و فضایی دائمی برای تأمل." },
  },
];

/* ============================ SPECIAL PROJECTS ============================ */
const special = [
  {
    slug: "collectors-edition-i",
    order: 1,
    kind: { en: "Limited release", fa: "انتشار محدود" },
    date: "2026-03-01",
    en: {
      title: "Collector's Edition I",
      description: "A limited series of cast bronze studies, each paired with a signed digital twin.",
      body: `A limited release of twelve bronze studies. Each physical work is accompanied by a signed, tokenised digital twin and a fragment of the original sketch.`,
    },
    fa: {
      title: "نسخه‌ی کلکسیونر I",
      description: "سری محدودی از مطالعات برنزی ریخته‌گری‌شده، هر یک همراه با دوقلوی دیجیتال امضاشده.",
      body: `انتشار محدودِ دوازده مطالعه‌ی برنزی. هر اثر فیزیکی با دوقلوی دیجیتالِ امضاشده و پاره‌ای از طرح اولیه همراه است.`,
    },
  },
  {
    slug: "open-studio-invitation",
    order: 2,
    kind: { en: "Invitation", fa: "دعوت" },
    date: "2026-05-15",
    en: {
      title: "Open Studio — By Invitation",
      description: "A small number of collectors and curators are invited to the studio each season.",
      body: `Each season a small number of collectors and curators are invited into the studio to witness work in progress and the thinking behind it.`,
    },
    fa: {
      title: "کارگاهِ باز — با دعوت",
      description: "هر فصل، شماری اندک از کلکسیونرها و کیوریتورها به کارگاه دعوت می‌شوند.",
      body: `هر فصل، شماری اندک از کلکسیونرها و کیوریتورها به کارگاه دعوت می‌شوند تا شاهد کارِ در جریان و اندیشه‌ی پشت آن باشند.`,
    },
  },
];

/* ============================ ABOUT (pages) ============================ */
const aboutFa = `نگاه من به هنر از این باور سرچشمه می‌گیرد که هر جزء جهان، صرف‌نظر از میزان دیده‌شدن یا اهمیت ظاهری آن، دارای کارکرد و وظیفه‌ای طبیعی است.

## مشاهده

من خود را در این جهان بیش از هر چیز یک ناظر می‌دانم؛ آگاهی‌ای موقت و ناچیز در امتداد تایم‌لاین بی‌کران هستی. حضوری کوتاه که فرصتی محدود برای دیدن، فهمیدن و به اشتراک گذاشتن تجربه‌ی زیستن در اختیار دارد.

زنبور عسل خود را وقف ساختن عسل می‌کند، درخت سیب در موعد خود میوه می‌دهد، فارغ از آنکه رهگذری از سایه یا میوه‌اش بهره‌مند شود یا نه. من نیز برای خود وظیفه‌ای قائل هستم؛ وظیفه‌ای کوچک اما صادقانه: تلاش برای فهم جهان و بازتاب آنچه می‌بینم از طریق هنر.

## فرم

با نگاهی ریشه‌گرفته از خاورمیانه و عشقی جهان‌وطنی به انسان و زندگی، به مشاهده و واکاوی این کلونی عظیم انسانی می‌پردازم. هر رویدادی که در جریان پرشتاب زندگی انسان رخ می‌دهد، از لایه‌های متعددی از معنا، احساس، تاریخ، ترس، امید و تناقض تشکیل شده است.

> مجسمه برای من تنها یک شیء نیست؛ ابزاری است برای آشکار کردن آن چیزی که در نگاه نخست دیده نمی‌شود.

تلاشی برای مرئی ساختن پرسش‌ها، تردیدها، امیدها و تناقض‌هایی که در زیر سطح زندگی روزمره پنهان شده‌اند.

## افق

من معتقدم تمدن انسانی، علی‌رغم پیشرفت‌های خیره‌کننده‌ی تکنولوژیک، هنوز فاصله‌ی قابل توجهی با رشد درونی خود دارد. هنر برای من جستجویی در مسیر این پیشرفت واقعی است.

ظهور هوش مصنوعی، جهان‌های دیجیتال و متاورس را نه تهدید، بلکه بستری تازه برای گسترش قلمرو آفرینش هنری می‌بینم. همان‌گونه که می‌توان فضایی خالی را با یک مجسمه معنا بخشید، شاید بتوان زمان را نیز با هنر پُر کرد.

فعالیت هنری من تلاشی است برای ثبت بخشی از این آگاهی کوتاه در حافظه‌ی جهان؛ نه برای شهرت، نه برای ماندگاری نام، بلکه برای انجام مأموریتی که برای خود در این جهان متصورم؛ مأموریتی کوچک در برابر عظمت هستی، اما ارزشمند به اندازه‌ی تمام صداقتی که می‌توان در آن نهاد.`;

const aboutEn = `My approach to art springs from a single belief: that every part of the world, however unseen or seemingly unimportant, carries a natural function and duty.

## Observation

Before anything else, I consider myself an observer — a temporary, minor consciousness along the boundless timeline of being. A brief presence with a limited window to see, to understand, and to share the experience of being alive.

The bee devotes itself to making honey; the apple tree gives fruit in its season, indifferent to whether any passerby benefits from its shade or fruit. I, too, hold a duty for myself — small but honest: to try to understand the world and to reflect what I see through art.

## Form

With a gaze rooted in the Middle East and a cosmopolitan love for humankind and for life, I observe and examine this vast human colony. Every event in the rushing current of human life is built of many layers — meaning, emotion, history, fear, hope and contradiction.

> A sculpture, to me, is not merely an object; it is an instrument for revealing what is not seen at first glance.

It is an attempt to make visible the questions, doubts, hopes and contradictions hidden beneath the surface of everyday life.

## Horizon

I believe that human civilisation, despite its astonishing technological progress, still lags far behind its own inner growth. Art, for me, is a search along the path of that real progress.

I see the rise of artificial intelligence, digital worlds and the metaverse not as a threat but as new ground for expanding the realm of creation. Just as an empty space can be given meaning by a sculpture, perhaps time itself can be filled with art.

My work is an attempt to record a fragment of this brief consciousness in the memory of the world — not for fame, nor for the permanence of a name, but to carry out the mission I imagine for myself: small against the vastness of being, yet worth all the honesty one can place within it.`;

/* ============================ WRITE ALL ============================ */
async function run() {
  for (const a of artworks) {
    for (const loc of ["en", "fa"]) {
      const d = a[loc];
      await doc("artworks", loc, a.slug, {
        title: d.title,
        description: d.description,
        concept: d.concept,
        materials: d.materials,
        dimensions: d.dimensions,
        year: a.year,
        collection: d.collection,
        cover: undefined,
        model: a.model ? `/models/${a.slug}.glb` : undefined,
        featured: a.featured,
        order: a.order,
      }, d.body);
    }
  }
  for (const e of exhibitions) {
    for (const loc of ["en", "fa"]) {
      const d = e[loc];
      await doc("exhibitions", loc, e.slug, {
        title: d.title, date: e.date, year: e.year,
        venue: d.venue, city: d.city, description: d.description,
        featured: e.featured, order: e.order,
      }, d.body);
    }
  }
  for (const p of perspectives) {
    for (const loc of ["en", "fa"]) {
      const d = p[loc];
      await doc("perspectives", loc, p.slug, {
        title: d.title, date: p.date, category: p.category,
        excerpt: d.excerpt, featured: p.featured, order: p.order,
      }, d.body);
    }
  }
  for (const x of discourses) {
    for (const loc of ["en", "fa"]) {
      const d = x[loc];
      await doc("discourses", loc, x.slug, {
        title: d.title, date: x.date, kind: x.kind,
        description: d.description, duration: x.duration, order: x.order,
      }, d.body);
    }
  }
  for (const j of journal) {
    for (const loc of ["en", "fa"]) {
      const d = j[loc];
      await doc("journal", loc, j.slug, {
        title: d.title, date: j.date, place: d.place, order: j.order,
      }, d.body);
    }
  }
  for (const m of roadmap) {
    for (const loc of ["en", "fa"]) {
      const d = m[loc];
      await doc("roadmap", loc, m.slug, {
        title: d.title, phase: m.phase, status: m.status,
        description: d.description, order: m.order,
      }, `${d.description}`);
    }
  }
  for (const s of special) {
    for (const loc of ["en", "fa"]) {
      const d = s[loc];
      await doc("special-projects", loc, s.slug, {
        title: d.title, kind: s.kind[loc], date: s.date,
        description: d.description, order: s.order,
      }, d.body);
    }
  }
  await doc("pages", "fa", "about", { title: "درباره" }, aboutFa);
  await doc("pages", "en", "about", { title: "About" }, aboutEn);

  console.log("Content generated.");
}

run();

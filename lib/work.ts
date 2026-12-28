import type { Locale } from "./site";

type Text = Record<Locale, string>;

/**
 * Videos are the only heavy files on the site. They are served from /public by default;
 * set NEXT_PUBLIC_VIDEO_BASE to a CDN origin to move them without touching the code.
 */
const videoBase = (process.env.NEXT_PUBLIC_VIDEO_BASE ?? "").replace(/\/+$/, "");

export const videoSrc = (id: string) => `${videoBase}/work/video/${id}.mp4`;
export const posterSrc = (id: string) => `/work/poster/${id}.webp`;

export type WorkVideo = {
  /** File name of the video and of its poster */
  id: string;
  /** Client name for ads, video title for app explainers */
  title: Text;
  kind: Text;
  seconds: number;
  /** 16:9 instead of the default 9:16 */
  wide?: boolean;
};

/** Ads and reels made for clients, and our own. All of them show on the work page. */
export const adVideos: WorkVideo[] = [
  { id: "angora", title: { ar: "أنقوره", en: "Angora" }, kind: { ar: "إعلان خدمة تنظيف", en: "Cleaning service ad" }, seconds: 23 },
  { id: "oneq", title: { ar: "ون كيو", en: "OneQ" }, kind: { ar: "قصة قصيرة لتطبيق", en: "Short story for an app" }, seconds: 30 },
  { id: "rafidan", title: { ar: "الرافدين", en: "Al-Rafidan" }, kind: { ar: "إعلان أبواب", en: "Doors ad" }, seconds: 29 },
  { id: "kamara", title: { ar: "كمارا للتجارة", en: "Kamara Trading" }, kind: { ar: "إعلان تصدير", en: "Export ad" }, seconds: 25 },
  { id: "mama", title: { ar: "ماما فود", en: "Mama Food" }, kind: { ar: "إعلان أكل بيتي", en: "Home-cooked food ad" }, seconds: 41 },
  { id: "african", title: { ar: "المركز الأفريقي", en: "African Center" }, kind: { ar: "إعلان مكتب هندسي", en: "Engineering office ad" }, seconds: 27 },
  { id: "salon", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "إعلان باقة", en: "Package ad" }, seconds: 11 },
  { id: "valory", title: { ar: "فالوري للعطور", en: "Valory Parfumes" }, kind: { ar: "إعلان عطور", en: "Perfume ad" }, seconds: 19 },
  { id: "urooj", title: { ar: "كراج العروج", en: "Al Urooj Garage" }, kind: { ar: "إعلان كراج سيارات", en: "Car garage ad" }, seconds: 24 },
  { id: "radef", title: { ar: "الرادف للتجارة والمقاولات", en: "Al Radef Trading & Contracting" }, kind: { ar: "فيديو تعريفي", en: "Company intro" }, seconds: 31 },
  { id: "ammon", title: { ar: "عمّون قطر", en: "Ammon Qatar" }, kind: { ar: "إعلان تحصيل ديون", en: "Debt collection ad" }, seconds: 64 },
  { id: "african-office", title: { ar: "المركز الأفريقي", en: "African Center" }, kind: { ar: "جولة في المكتب", en: "Office tour" }, seconds: 26 },
  { id: "rafidan-mirrors", title: { ar: "الرافدين", en: "Al-Rafidan" }, kind: { ar: "ريل أنواع المرايا", en: "Mirror types reel" }, seconds: 21 },
  { id: "salon-scrub", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "إعلان مساج السكراب", en: "Scrub massage ad" }, seconds: 15 },
  { id: "oneq-soon", title: { ar: "ون كيو", en: "OneQ" }, kind: { ar: "إعلان تشويقي", en: "Teaser" }, seconds: 15 },
  { id: "rafidan-glass", title: { ar: "الرافدين", en: "Al-Rafidan" }, kind: { ar: "إعلان زجاج ومرايا", en: "Glass and mirrors ad" }, seconds: 35 },
  { id: "kamara-export", title: { ar: "كمارا للتجارة", en: "Kamara Trading" }, kind: { ar: "إعلان المواشي والمحاصيل", en: "Livestock and crops ad" }, seconds: 35 },
  { id: "african-ad", title: { ar: "المركز الأفريقي", en: "African Center" }, kind: { ar: "إعلان الخدمات", en: "Services ad" }, seconds: 36 },
  { id: "urooj-site", title: { ar: "كراج العروج", en: "Al Urooj Garage" }, kind: { ar: "موشن شرح الموقع", en: "Website walkthrough in motion" }, seconds: 30 },
  { id: "salon-menu-2", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "مساج الأحجار الساخنة", en: "Hot stone massage" }, seconds: 22 },
  { id: "radef-fix", title: { ar: "الرادف للتجارة والمقاولات", en: "Al Radef Trading & Contracting" }, kind: { ar: "إعلان الصيانة", en: "Maintenance ad" }, seconds: 30 },
  { id: "ammon-first", title: { ar: "عمّون قطر", en: "Ammon Qatar" }, kind: { ar: "إعلان قصير", en: "Short ad" }, seconds: 35 },
  { id: "tadawul", title: { ar: "دورة تداول", en: "Trading course" }, kind: { ar: "موشن إعلاني", en: "Motion ad" }, seconds: 20 },
  { id: "rafidan-owner", title: { ar: "الرافدين", en: "Al-Rafidan" }, kind: { ar: "إعلان بصوت صاحب الشركة", en: "Ad in the owner's voice" }, seconds: 31 },
  { id: "salon-menu-6", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "سكرب وزيوت", en: "Scrub and oils" }, seconds: 22 },
  { id: "app-whatsapp-motion", title: { ar: "Any Business", en: "Any Business" }, kind: { ar: "موشن واتساب للأعمال", en: "WhatsApp Business motion" }, seconds: 24 },
  { id: "urooj-brakes", title: { ar: "كراج العروج", en: "Al Urooj Garage" }, kind: { ar: "شرح الفرامل بالرسم", en: "How brakes work, drawn" }, seconds: 27 },
  { id: "salon-sport", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "إعلان المساج الرياضي", en: "Sports massage ad" }, seconds: 21 },
  { id: "angora-talk", title: { ar: "أنقوره", en: "Angora" }, kind: { ar: "ريل قصير", en: "Short reel" }, seconds: 11 },
  { id: "rafidan-voiceover", title: { ar: "الرافدين", en: "Al-Rafidan" }, kind: { ar: "إعلان بتعليق صوتي", en: "Voice-over ad" }, seconds: 33 },
  { id: "salon-menu-1", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "مساج Best", en: "Best massage" }, seconds: 22 },
  { id: "salon-menu-3", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "مساج الكاسات الهوائية", en: "Cupping massage" }, seconds: 22 },
  { id: "salon-menu-4", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "الكاسات والأحجار", en: "Cupping and hot stones" }, seconds: 22 },
  { id: "rafidan-works", title: { ar: "الرافدين", en: "Al-Rafidan" }, kind: { ar: "مونتاج الأعمال", en: "Projects montage" }, seconds: 33 },
  { id: "salon-menu-5", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "مساج القدمين", en: "Foot massage" }, seconds: 22 },
  { id: "salon-menu-7", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "المساج اللمفاوي", en: "Lymphatic massage" }, seconds: 23 },
  { id: "salon-menu-8", title: { ar: "بست صالون", en: "Best Salon & Spa" }, kind: { ar: "مساج الأخشاب", en: "Wood therapy massage" }, seconds: 22 },
];

/** Posters on the wall behind the work page title: a fixed pick, so adding a video does not reshuffle it. No cars. */
export const wallPosters = [
  "angora", "oneq", "rafidan", "kamara", "mama", "african", "salon", "valory", "radef",
  "ammon", "african-office", "rafidan-mirrors", "salon-scrub", "oneq-soon", "rafidan-glass", "app-whatsapp", "app-directory",
];

/** The app explainer shown large on the home page: one cut per language. */
export const appFeature: Record<Locale, WorkVideo> = {
  ar: { id: "app-benefits", title: { ar: "فوائد التطبيق", en: "What the app does for you" }, kind: { ar: "شرح", en: "Explainer" }, seconds: 103 },
  en: { id: "app-benefits-en", title: { ar: "فوائد التطبيق", en: "What the app does for you" }, kind: { ar: "شرح", en: "Explainer" }, seconds: 107 },
};

/** Silent loop that plays inside the phone frame on the home page (first seconds of the explainer). */
export const appFeatureLoop: Record<Locale, string> = { ar: "app-benefits-loop", en: "app-benefits-en-loop" };

/** Shorter explainers listed next to it. They are voiced in Arabic. */
export const appExplainers: WorkVideo[] = [
  { id: "app-whatsapp", title: { ar: "واتساب للأعمال داخل التطبيق", en: "WhatsApp Business inside the app" }, kind: { ar: "شرح", en: "Explainer" }, seconds: 27 },
  { id: "app-directory", title: { ar: "صفحة شركتك وطلباتك أونلاين", en: "Your company page and online orders" }, kind: { ar: "شرح", en: "Explainer" }, seconds: 20 },
];

export type WorkSite = {
  id: string;
  name: Text;
  kind: Text;
  /** Live address, without the protocol */
  host: string;
};

export const sites: WorkSite[] = [
  {
    id: "acec",
    name: { ar: "المركز الأفريقي للاستشارات الهندسية", en: "African Center for Engineering Consultancy" },
    kind: { ar: "منصة مناقصات إلكترونية لبناء الفلل", en: "E-tendering platform for villa construction" },
    host: "acec.qa",
  },
  {
    id: "ammon",
    name: { ar: "عمّون قطر", en: "Ammon Qatar" },
    kind: { ar: "موقع تحصيل ديون وتأسيس شركات", en: "Debt collection and company formation website" },
    host: "ammonqatar.com",
  },
  {
    id: "soso",
    name: { ar: "سوسو صالون نسائي", en: "Soso Ladies Salon" },
    kind: { ar: "موقع صالون نسائي بخدمة منزلية", en: "Ladies salon website with home service" },
    host: "soso-ladies.qa",
  },
  {
    id: "mama",
    name: { ar: "ماما فود", en: "Mama Food" },
    kind: { ar: "متجر أكل بيتي بطلب وتوصيل", en: "Home-cooked food store with ordering and delivery" },
    host: "mama-food.qa",
  },
  {
    id: "radef",
    name: { ar: "الرادف للتجارة والمقاولات", en: "Al Radef Trading & Contracting" },
    kind: { ar: "موقع شركة مقاولات", en: "Contracting company website" },
    host: "alradif-website.amplify.app",
  },
  {
    id: "urooj",
    name: { ar: "كراج العروج", en: "Al Urooj Garage" },
    kind: { ar: "موقع كراج سيارات", en: "Car garage website" },
    host: "urooj-garage.amplify.app",
  },
  {
    id: "bayan",
    name: { ar: "البيان للإلكترونيات", en: "Al Bayan Electronics" },
    kind: { ar: "موقع مصنع إضاءة LED", en: "LED lighting factory website" },
    host: "main.d2aahdx4z5bvze.amplifyapp.com",
  },
  {
    id: "angora",
    name: { ar: "أنقوره لتنظيف المباني", en: "Angora Building Cleaning" },
    kind: { ar: "صفحة تعريفية بحجز عبر واتساب", en: "Landing page with WhatsApp booking" },
    host: "main.d2xgw7zr43xpix.amplifyapp.com",
  },
];

export type WorkApp = {
  id: string;
  name: Text;
  text: Text;
  host: string;
  /** Soft background behind the phone */
  tint: string;
};

export const apps: WorkApp[] = [
  {
    id: "any-business",
    name: { ar: "Any Business", en: "Any Business" },
    text: { ar: "سوشال ميديا وواتساب وإعلانات في مكان واحد", en: "Social media, WhatsApp and ads in one place" },
    host: "app.fontain.qa",
    tint: "#e7f6f3",
  },
  {
    id: "oneq",
    name: { ar: "ون كيو", en: "OneQ" },
    text: { ar: "حجوزات واشتراكات وهدايا في قطر", en: "Bookings, subscriptions and gifts in Qatar" },
    host: "oneq.qa",
    tint: "#f6e9ec",
  },
  {
    id: "oneq-activities",
    name: { ar: "ون كيو للمدارس والأنشطة", en: "OneQ Schools & Activities" },
    text: { ar: "العب وتعلّم واحجز، قطر كلها في تطبيق واحد", en: "Play, learn and book: all of Qatar in one app" },
    host: "main.dg9g67lujh0do.amplifyapp.com",
    tint: "#f3eaee",
  },
];

/** 83 → "1:23" */
export function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** Flat shape handed to the client player, so only the current language is shipped. */
export type PlayerItem = {
  id: string;
  src: string;
  poster: string;
  title: string;
  kind: string;
  time: string;
  wide: boolean;
};

export function toPlayerItem(video: WorkVideo, locale: Locale): PlayerItem {
  return {
    id: video.id,
    src: videoSrc(video.id),
    poster: posterSrc(video.id),
    title: video.title[locale],
    kind: video.kind[locale],
    time: clock(video.seconds),
    wide: Boolean(video.wide),
  };
}

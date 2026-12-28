import type { Locale } from "@/lib/site";

type Text = Record<Locale, string>;

/** One picture in the viewer. `lang` marks a picture that exists once per language. */
type Shot = { file: string; w: number; h: number; caption: Text };
/** A picture, or the same picture in Arabic and in English */
type Frame = Shot | Record<Locale, Shot>;

export type DesignPiece = {
  id: string;
  /** Shown as the card's name */
  title: Text;
  /** Shown under the name: what the piece is */
  kind: Text;
  frames: Frame[];
};

export type GalleryImage = { src: string; w: number; h: number; caption: string };
export type GalleryPiece = { id: string; title: string; kind: string; images: GalleryImage[] };

const BOARD = [1600, 1000] as const;
const POST = [1080, 1350] as const;
const STORY = [1080, 1920] as const;

const shot = (file: string, size: readonly [number, number], ar: string, en: string): Shot => ({
  file,
  w: size[0],
  h: size[1],
  caption: { ar, en },
});

/** The same design in both languages: files end in -ar and -en */
const both = (file: string, size: readonly [number, number], ar: string, en: string): Record<Locale, Shot> => ({
  ar: shot(`${file}-ar`, size, `${ar}، بالعربية`, `${en}, Arabic`),
  en: shot(`${file}-en`, size, `${ar}، بالإنجليزية`, `${en}, English`),
});

/* Identities we designed: our own, and a client's. The van and the booth are proposals, and their captions say so. */
export const identities: DesignPiece[] = [
  {
    id: "fontain",
    title: { ar: "فونتين", en: "Fontain" },
    kind: { ar: "هوية بصرية وتطبيقاتها", en: "Brand identity and applications" },
    frames: [
      shot("brand-fontain-board", BOARD, "لوحة الهوية: الشعار والألوان والخطوط", "Identity board: logo, colours and type"),
      shot("brand-fontain-stationery", BOARD, "القرطاسية: بطاقة وورق رسمي وظرف", "Stationery: card, letterhead and envelope"),
      both("brand-fontain-social", BOARD, "قالب منشورات السوشال", "Social post template"),
      shot("brand-fontain-vehicle", BOARD, "تلبيس مركبة، تصميم مقترح", "Vehicle wrap, proposed design"),
      shot("brand-fontain-booth", BOARD, "جناح معرض، تصميم مقترح", "Exhibition booth, proposed design"),
    ],
  },
  {
    id: "dazagra",
    title: { ar: "وكالة الدزغرا الدولية للسفر والسياحة", en: "Dazagra International Travel & Tourism" },
    kind: { ar: "هوية بصرية لوكالة سفر", en: "Brand identity for a travel agency" },
    frames: [
      shot("brand-dazagra-board", BOARD, "لوحة الهوية: الشعار والألوان والخط", "Identity board: logo, colours and type"),
      shot("brand-dazagra-social", BOARD, "صورة الحساب والغلاف ومنشور الافتتاح", "Profile picture, cover and launch post"),
      shot("brand-dazagra-stationery", BOARD, "القرطاسية: ورق رسمي وظرف وبطاقة", "Stationery: letterhead, envelope and card"),
    ],
  },
];

const SAMPLE_POST: Text = { ar: "نموذج · منشور سوشال", en: "Sample · social post" };
const SAMPLE_POST_STORY: Text = { ar: "نموذج · منشور وستوري", en: "Sample · post and story" };

/* Concept work for made-up brands, shown under a heading that says so. */
export const samplePosts: DesignPiece[] = [
  {
    id: "padel",
    title: { ar: "لفّة بادل", en: "Laffa Padel" },
    kind: SAMPLE_POST_STORY,
    frames: [both("social-padel", POST, "المنشور", "Post"), both("story-padel", STORY, "الستوري", "Story")],
  },
  {
    id: "restaurant",
    title: { ar: "موج ولومي", en: "Mouj & Loomi" },
    kind: SAMPLE_POST_STORY,
    frames: [both("social-restaurant", POST, "المنشور", "Post"), both("story-restaurant", STORY, "الستوري", "Story")],
  },
  { id: "florist", title: { ar: "ضحويّة", en: "Dahwiya" }, kind: SAMPLE_POST, frames: [both("social-florist", POST, "المنشور", "Post")] },
  { id: "home", title: { ar: "بيت خيزرانة", en: "Khaizarana Home" }, kind: SAMPLE_POST, frames: [both("social-home", POST, "المنشور", "Post")] },
  { id: "kids", title: { ar: "ألف وبالونة", en: "Alif & Balloon" }, kind: SAMPLE_POST, frames: [both("social-kids", POST, "المنشور", "Post")] },
  { id: "books", title: { ar: "سطر ونُص", en: "Satr & Noss" }, kind: SAMPLE_POST, frames: [both("social-books", POST, "المنشور", "Post")] },
];

export const sampleBoards: DesignPiece[] = [
  {
    id: "tayya-identity",
    title: { ar: "لوحة هوية", en: "Identity board" },
    kind: { ar: "نموذج · خدمة غسيل وكوي «طيّة»", en: "Sample · “Tayya” laundry service" },
    frames: [shot("identity-tayya", BOARD, "لوحة هوية «طيّة»", "“Tayya” identity board")],
  },
  {
    id: "vehicle",
    title: { ar: "تلبيس مركبة", en: "Vehicle wrap" },
    kind: { ar: "نموذج · تصميم على قالب المركبة", en: "Sample · design on the vehicle template" },
    frames: [
      shot("vehicle-tayya", BOARD, "سيارة التوصيل «طيّة»", "“Tayya” delivery van"),
      shot("brand-fontain-vehicle", BOARD, "مركبة فونتين، تصميم مقترح", "Fontain van, proposed design"),
    ],
  },
  {
    id: "booth",
    title: { ar: "جناح معرض", en: "Exhibition booth" },
    kind: { ar: "نموذج · تصميم الجناح بمقاساته", en: "Sample · booth design with dimensions" },
    frames: [
      shot("booth-tayya", BOARD, "جناح «طيّة»", "“Tayya” booth"),
      shot("brand-fontain-booth", BOARD, "جناح فونتين، تصميم مقترح", "Fontain booth, proposed design"),
    ],
  },
  {
    id: "calendar",
    title: { ar: "تقويم محتوى لشهر", en: "One-month content calendar" },
    kind: { ar: "نموذج · مطعم «موج ولومي»", en: "Sample · “Mouj & Loomi” restaurant" },
    frames: [both("content-calendar", BOARD, "تقويم المحتوى", "Content calendar")],
  },
  {
    id: "storyboard",
    title: { ar: "ستوري بورد لإعلان 30 ثانية", en: "Storyboard for a 30-second ad" },
    kind: { ar: "نموذج · إعلان «طيّة»", en: "Sample · “Tayya” ad" },
    frames: [both("storyboard-tayya", BOARD, "الستوري بورد", "Storyboard")],
  },
];

const isShot = (frame: Frame): frame is Shot => "file" in frame;

/** Flattens a piece for one language: where a design exists in both, the page's language comes first. */
export function toGalleryPiece(piece: DesignPiece, locale: Locale): GalleryPiece {
  const other: Locale = locale === "ar" ? "en" : "ar";
  const shots = piece.frames.flatMap((frame) => (isShot(frame) ? [frame] : [frame[locale], frame[other]]));
  return {
    id: piece.id,
    title: piece.title[locale],
    kind: piece.kind[locale],
    images: shots.map((s) => ({ src: `/work/design/${s.file}.webp`, w: s.w, h: s.h, caption: s.caption[locale] })),
  };
}

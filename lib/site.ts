/**
 * Central site configuration.
 * TODO (client): replace the placeholder contact details below with the real ones.
 */
export const site = {
  name: "Fontain",
  nameAr: "فونتان",
  legalName: "Fontaine Software Cybersecurity Web Design and Advertising W.L.L.",
  legalNameAr: "فونتيين للبرمجيات والأمن السيبراني وتصميم المواقع والإعلان ذ.م.م",
  /** Meta Pixel (dataset "Fontain Website", business portfolio fontain) */
  metaPixelId: "1179983854545770",
  /** Any Business booking address of the company "Fontain Digital": every enquiry also lands in its Contacts & leads */
  bookingUrl: "https://app.fontain.qa/api/public/bookings/ZDA4NDFiZmMtZWM2ZC00MDc3LWI4MjAtN2RmYThmODFlNzk0.ZmWzL2C4rJBjeXIpJCIeDwCbnogd5l9k",
  /** Commercial Registration number (MOCI) */
  cr: "253297",
  url: "https://www.fontain.qa",
  email: "info@fontain.qa",
  phone: "+974 5561 0920",
  /** International format without "+", used for wa.me links */
  whatsapp: "97455610920",
  address: {
    en: "Doha, Qatar",
    ar: "الدوحة، قطر",
  },
  mapsUrl: "https://maps.google.com/?q=Doha,Qatar",
  hours: {
    en: "Sun – Thu, 9:00 – 18:00",
    ar: "الأحد – الخميس، 9:00 – 18:00",
  },
  social: {
    instagram: "https://instagram.com/fontain", // TODO
    facebook: "https://facebook.com/fontain", // TODO
    linkedin: "https://linkedin.com/company/fontain", // TODO
    x: "https://x.com/fontain", // TODO
    tiktok: "https://tiktok.com/@fontain", // TODO
  },
  founded: 2024,
} as const;

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

/** Build a localized path, e.g. localePath("ar", "/services") → "/ar/services" */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.replace(/\/$/, "");
  return `/${locale}${clean}`;
}

/** Swap the locale segment of a pathname, keeping the rest of the URL. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/");
  if (parts.length > 1 && isLocale(parts[1])) {
    parts[1] = to;
    return parts.join("/") || `/${to}`;
  }
  return `/${to}${pathname === "/" ? "" : pathname}`;
}

export function waLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

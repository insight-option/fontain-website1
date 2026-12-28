import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesOrbit from "@/components/heroes/ServicesOrbit";
import ServicesGrid from "@/components/ServicesGrid";
import CTA from "@/components/CTA";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { orbitServices } from "@/lib/services";
import { isLocale, localePath, type Locale } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  return buildMetadata({ locale, path: "/services", title: dict.services.pageTitle, description: dict.services.pageSubtitle });
}

export default async function ServicesPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  const orbit = orbitServices.map((s) => ({ slug: s.slug, title: s.title[locale], icon: s.icon, href: localePath(locale, `/services/${s.slug}`) }));

  return (
    <>
      <PageHero locale={locale} eyebrow={dict.services.eyebrow} title={dict.services.pageTitle} subtitle={dict.services.pageSubtitle} scene="orbits" focus=".orbit">
        <ServicesOrbit items={orbit} more={dict.services.learnMore} label={dict.services.pageTitle} />
      </PageHero>

      <section className="relative z-[1] bg-bg pt-14 pb-24 lg:pt-20">
        <div className="container-x">
          <ServicesGrid locale={locale} dict={dict} variant="grouped" />
        </div>
      </section>

      <CTA locale={locale} dict={dict} />
    </>
  );
}

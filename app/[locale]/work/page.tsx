import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SectionTabs from "@/components/work/SectionTabs";
import WorkVideos from "@/components/work/WorkVideos";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { isLocale, localePath, type Locale } from "@/lib/site";
import { adVideos, apps, featuredAds, sites, toPlayerItem } from "@/lib/work";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  return buildMetadata({ locale, path: "/work", title: dict.work.metaTitle, description: dict.work.pageSubtitle });
}

function GroupHeading({ title }: { title: string }) {
  return (
    <Reveal className="mb-6 flex items-center gap-4">
      <h2 className="text-xl font-bold text-ink sm:text-2xl">{title}</h2>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </Reveal>
  );
}

export default async function WorkPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  const w = dict.work;

  const tabs = [
    { id: "videos", label: w.videos },
    { id: "websites", label: w.websites },
    { id: "apps", label: w.apps },
  ];

  // The invite card closes the websites grid. Whatever the number of sites, it fills what is left of its row,
  // and when it has the row to itself it turns into a strip.
  const aloneOnTwo = sites.length % 2 === 0;
  const leftOfThree = sites.length % 3;
  const inviteSpan = [
    aloneOnTwo ? "sm:col-span-2" : "",
    leftOfThree === 0 ? "lg:col-span-3" : leftOfThree === 1 ? "lg:col-span-2" : "lg:col-span-1",
  ].join(" ");
  const inviteStrip = [aloneOnTwo ? "work-invite-strip-sm" : "", leftOfThree === 0 ? "work-invite-strip-lg" : ""].join(" ");

  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-12 lg:pt-44">
        <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
          <div className="blob" style={{ width: 460, height: 460, top: -200, insetInlineEnd: -140, background: "#c6f1ec" }} />
          <div className="blob" style={{ width: 400, height: 400, top: -120, insetInlineStart: -160, background: "#c9e9ff", animationDelay: "-8s" }} />
        </div>
        <div className="container-x">
          <SectionHeading as="h1" eyebrow={w.eyebrow} title={w.pageTitle} subtitle={w.pageSubtitle} />
        </div>
      </section>

      <div className="pb-24">
        <div className="container-x">
          <SectionTabs tabs={tabs} label={w.jump} />

          <section id="videos" className="work-section">
            <GroupHeading title={w.videos} />
            <WorkVideos
              items={adVideos.map((v) => toPlayerItem(v, locale))}
              initial={featuredAds}
              labels={{ play: w.play, showAll: w.showAll, ...w.player }}
            />
          </section>

          <section id="websites" className="work-section mt-20">
            <GroupHeading title={w.websites} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sites.map((s, i) => (
                <Reveal key={s.id} delay={(i % 3) * 70} className="h-full">
                  <a href={`https://${s.host}`} target="_blank" rel="noopener noreferrer" className="card work-site">
                    <span className="work-site-bar" dir="ltr">
                      <span className="work-site-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="work-site-url">{s.host}</span>
                    </span>
                    <span className="work-site-shot">
                      <Image
                        src={`/work/site/${s.id}.webp`}
                        alt={`${s.name[locale]} — ${s.kind[locale]}`}
                        width={1200}
                        height={2400}
                        sizes="(min-width: 1280px) 395px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 94vw"
                      />
                    </span>
                    <span className="work-meta">
                      <span className="min-w-0">
                        <b>{s.name[locale]}</b>
                        <small>{s.kind[locale]}</small>
                      </span>
                      <span className="work-go">
                        {w.visitSite}
                        <ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
              <Reveal delay={(sites.length % 3) * 70} className={`h-full ${inviteSpan}`}>
                <Link href={localePath(locale, "/contact")} className={`work-invite ${inviteStrip}`}>
                  <span className="work-invite-copy">
                    <b>{w.inviteTitle}</b>
                    <small>{w.inviteText}</small>
                  </span>
                  <span className="btn-primary work-invite-cta">{dict.nav.getStarted}</span>
                </Link>
              </Reveal>
            </div>
          </section>

          <section id="apps" className="work-section mt-20">
            <GroupHeading title={w.apps} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {apps.map((a, i) => (
                <Reveal key={a.id} delay={(i % 3) * 70} className="h-full">
                  <a href={`https://${a.host}`} target="_blank" rel="noopener noreferrer" className="card work-app">
                    <span className="work-app-stage" style={{ background: a.tint }}>
                      <span className="work-app-lift">
                        <span className="work-app-phone float" style={{ "--dur": "7s", "--delay": `${-i * 2.2}s` } as CSSProperties}>
                          <Image src={`/work/app/${a.id}.webp`} alt="" width={780} height={1300} sizes="184px" />
                        </span>
                      </span>
                    </span>
                    <span className="work-meta work-meta-stack">
                      <span className="min-w-0">
                        <b>{a.name[locale]}</b>
                        <small>{a.text[locale]}</small>
                        <em dir="ltr">{a.host}</em>
                      </span>
                      <span className="work-go">
                        {w.openApp}
                        <ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </div>

      <CTA locale={locale} dict={dict} />
    </>
  );
}

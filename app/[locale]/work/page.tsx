import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import WorkWall from "@/components/heroes/WorkWall";
import DesignGallery from "@/components/work/DesignGallery";
import SectionTabs from "@/components/work/SectionTabs";
import WorkVideos from "@/components/work/WorkVideos";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { isLocale, localePath, type Locale } from "@/lib/site";
import { identities, sampleBoards, samplePosts, toGalleryPiece } from "@/lib/design";
import { adVideos, appFeature, apps, posterSrc, sites, toPlayerItem, wallPosters } from "@/lib/work";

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

  // The hero's wall: a fixed pick of posters from our own videos, two to a column, closed by the app explainer in this language.
  const posters = [...wallPosters, appFeature[locale].id].map(posterSrc);
  const wall = Array.from({ length: 9 }, (_, c) => [posters[(c * 2) % posters.length], posters[(c * 2 + 1) % posters.length]]);

  const tabs = [
    { id: "videos", label: w.tabs.videos },
    { id: "design", label: w.tabs.design },
    { id: "websites", label: w.tabs.websites },
    { id: "apps", label: w.tabs.apps },
  ];
  const viewer = { view: w.viewDesign, ...w.viewer };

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
      <PageHero locale={locale} eyebrow={w.eyebrow} title={w.pageTitle} subtitle={w.pageSubtitle} center backdrop={<WorkWall columns={wall} />} />

      <div className="relative z-[1] bg-bg pt-10 pb-24 lg:pt-12">
        <div className="container-x">
          <SectionTabs tabs={tabs} label={w.jump} />

          <section id="videos" className="work-section">
            <GroupHeading title={w.videos} />
            <WorkVideos
              items={adVideos.map((v) => toPlayerItem(v, locale))}
              initial={adVideos.length}
              labels={{ play: w.play, showAll: w.showAll, ...w.player }}
            />
          </section>

          <section id="design" className="work-section mt-20">
            <GroupHeading title={w.design} />

            <Reveal className="work-subhead">
              <h3>{w.identities}</h3>
            </Reveal>
            <DesignGallery
              pieces={identities.map((p) => toGalleryPiece(p, locale))}
              grid="grid gap-x-6 gap-y-9 lg:grid-cols-2"
              sizes="(min-width: 1280px) 606px, (min-width: 1024px) 47vw, 94vw"
              perRow={2}
              labels={viewer}
            />

            <Reveal className="work-subhead mt-14">
              <h3>{w.samples}</h3>
              <p>{w.samplesNote}</p>
            </Reveal>
            <DesignGallery
              pieces={samplePosts.map((p) => toGalleryPiece(p, locale))}
              grid="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-6 lg:gap-x-5"
              sizes="(min-width: 1280px) 190px, (min-width: 1024px) 15vw, (min-width: 640px) 31vw, 46vw"
              perRow={6}
              labels={viewer}
            />
            <div className="mt-9">
              <DesignGallery
                pieces={sampleBoards.map((p) => toGalleryPiece(p, locale))}
                grid="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3"
                sizes="(min-width: 1280px) 395px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 94vw"
                perRow={3}
                labels={viewer}
              >
                <Reveal delay={(sampleBoards.length % 3) * 70} className="h-full">
                  <Link href={localePath(locale, "/contact")} className="work-invite">
                    <span className="work-invite-copy">
                      <b>{w.designInviteTitle}</b>
                      <small>{w.designInviteText}</small>
                    </span>
                    <span className="btn-primary work-invite-cta">{dict.nav.getStarted}</span>
                  </Link>
                </Reveal>
              </DesignGallery>
            </div>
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

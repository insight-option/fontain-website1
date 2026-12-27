import Reveal from "./Reveal";
import AppVideos from "./work/AppVideos";
import { localePath, type Locale } from "@/lib/site";
import { appExplainers, appFeature, appFeatureLoop, toPlayerItem, videoSrc } from "@/lib/work";
import type { Dictionary } from "@/lib/i18n";

/** Home-page section: what the Any Business app does, told with its explainer videos. */
export default function AppShowcase({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const a = dict.appShowcase;
  return (
    <section id="app" className="relative scroll-mt-24 pt-4 pb-4 lg:pt-6 lg:pb-6">
      <div className="container-x">
        <Reveal from="scale">
          <AppVideos
            eyebrow={a.eyebrow}
            title={a.title}
            text={a.text}
            feature={toPlayerItem(appFeature[locale], locale)}
            loopSrc={videoSrc(appFeatureLoop[locale])}
            rows={appExplainers.map((v) => toPlayerItem(v, locale))}
            audioTag={a.arabicAudio || undefined}
            appUrl="https://app.fontain.qa"
            workHref={localePath(locale, "/work")}
            labels={{ play: dict.work.play, openApp: a.openApp, allWork: a.allWork, ...dict.work.player }}
          />
        </Reveal>
      </div>
    </section>
  );
}

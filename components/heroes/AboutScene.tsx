import Image from "next/image";
import { MapPin } from "lucide-react";
import HeroTilt from "@/components/HeroTilt";

/**
 * Showpiece of the about page: the brand picture in a frame that stands in depth, with the city
 * pinned in front of it. The picture drifts a little the other way when the frame leans, which is
 * what gives it depth.
 */
export default function AboutScene({ place, alt }: { place: string; alt: string }) {
  return (
    <HeroTilt className="about-scene">
      <div className="about-scene-tilt">
        <div className="about-frame">
          <div className="about-frame-in">
            <Image
              src="/images/services-fountain.webp"
              alt={alt}
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 560px, 92vw"
              priority
              className="about-frame-img"
            />
          </div>
        </div>
        <span className="about-pin">
          <span className="about-chip-in">
            <i>
              <MapPin size={15} strokeWidth={2} aria-hidden="true" />
            </i>
            {place}
          </span>
        </span>
      </div>
    </HeroTilt>
  );
}

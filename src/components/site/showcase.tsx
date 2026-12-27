import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

import community from "@/assets/showcase.webp";
import { useReveal } from "./use-reveal";

export function Showcase({ onExplore }: { onExplore: () => void }) {
  const ref = useReveal<HTMLElement>();
  const image = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = image.current;
    if (!layer) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        layer,
        { yPercent: 10 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: layer,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.4,
          },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="showcase-title" className="pt-10">
      <div className="px-4">
        <div className="mx-auto max-w-4xl rounded-t-4xl bg-card px-6 pt-14 pb-36 text-center shadow-soft md:pt-20 md:pb-[16vw]">
          <h2 id="showcase-title" className="display-lg mx-auto max-w-2xl">
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-line className="block">
                Find a Place to Call Home.
              </span>
            </span>
          </h2>
          <p data-reveal className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground">
            Gardens, water and shade on your doorstep. Explore communities planned around daily
            life.
          </p>
          <button
            type="button"
            data-reveal
            onClick={onExplore}
            className="group mt-7 inline-flex cursor-pointer items-center gap-3 rounded-full bg-primary py-1.5 pr-1.5 pl-6 text-sm font-semibold text-primary-foreground"
          >
            Explore All Properties
            <span className="grid size-9 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
          </button>
        </div>
      </div>

      {/* The sky in this photo is transparent, so the palms overlap the card above. */}
      <div className="pointer-events-none relative -mt-24 overflow-hidden md:-mt-[10vw]">
        <div ref={image}>
          <img
            src={community}
            alt="A resident looking out over white villas, palm trees and water"
            loading="lazy"
            width={2200}
            height={1003}
            className="h-[26rem] w-full object-cover object-bottom md:h-auto"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-t from-card to-transparent" />
      </div>
    </section>
  );
}

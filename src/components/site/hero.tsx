import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";

import tallSky from "@/assets/hero-tall-sky.webp";
import tallTower from "@/assets/hero-tall-tower.webp";
import wideSky from "@/assets/hero-wide-sky.webp";
import wideTower from "@/assets/hero-wide-tower.webp";

const STATS = [
  { value: "1,200+", label: "Homes listed" },
  { value: "350+", label: "Families moved" },
  { value: "12", label: "Neighbourhoods" },
];

const delay = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties;

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const tower = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });
      // Three depths: the sky lags, the word sinks behind the tower, the tower rises.
      timeline
        .to(sky.current, { yPercent: 7 }, 0)
        .to(word.current, { y: () => window.innerHeight * 0.24 }, 0)
        .to(tower.current, { yPercent: -1.6 }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      id="home"
      aria-labelledby="hero-title"
      className="hero relative isolate overflow-hidden bg-sky"
    >
      <div ref={sky} className="absolute inset-0 z-0">
        <div className="hero-stage">
          <picture>
            <source media="(orientation: portrait)" srcSet={tallSky} />
            <img
              src={wideSky}
              alt="Morning light over a green riverside neighbourhood in Bangladesh"
              fetchPriority="high"
              className="anim-settle size-full object-cover"
            />
          </picture>
        </div>
      </div>

      <div ref={word} className="absolute inset-0 z-10">
        <h1 id="hero-title" aria-label="Build Your Future">
          <span
            aria-hidden="true"
            className="hero-word absolute inset-x-0 flex justify-center leading-[0.8] font-extrabold tracking-[-0.055em]"
          >
            <span className="relative inline-flex">
              <span
                className="anim-rise absolute bottom-[calc(100%+0.02em)] left-[0.3em] font-display text-[max(1.6rem,0.085em)] leading-none font-bold tracking-tight whitespace-nowrap text-primary portrait:left-[0.05em]"
                style={delay(0.25)}
              >
                Build Your
              </span>
              {"Future".split("").map((letter, i) => (
                <span
                  key={i}
                  className="anim-rise inline-block bg-linear-to-b from-primary/85 to-primary/55 bg-clip-text pr-[0.008em] text-transparent [--rise:0.32em]"
                  style={delay(0.4 + i * 0.07)}
                >
                  {letter}
                </span>
              ))}
            </span>
          </span>
        </h1>
      </div>

      <div ref={tower} className="pointer-events-none absolute inset-0 z-20">
        <div className="hero-stage">
          <picture>
            <source media="(orientation: portrait)" srcSet={tallTower} />
            <img
              src={wideTower}
              alt=""
              fetchPriority="high"
              className="anim-settle size-full object-cover"
            />
          </picture>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 h-2/5 bg-linear-to-t from-primary/65 to-transparent" />

      <div className="shell relative z-30 h-full">
        <p
          className="anim-rise absolute top-24 right-[clamp(1.25rem,4vw,3rem)] max-w-[17rem] text-[13px] leading-6 text-foreground/70 portrait:right-auto portrait:left-[clamp(1.25rem,4vw,3rem)] portrait:max-w-sm"
          style={delay(0.9)}
        >
          Considered homes across Dhaka, Chattogram, Sylhet and Cox's Bazar, chosen for light,
          greenery and the way you want to live.
        </p>

        <div className="absolute inset-x-[clamp(1.25rem,4vw,3rem)] bottom-6 flex flex-col-reverse gap-6 text-primary-foreground md:bottom-9 md:flex-row md:items-end md:justify-between">
          <div className="anim-rise" style={delay(1.1)}>
            <dl className="flex gap-6 sm:gap-10">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="text-[11px] text-primary-foreground/75">{stat.label}</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[10px] text-primary-foreground/60">Demonstration figures</p>
          </div>

          <div className="anim-rise md:max-w-[17rem]" style={delay(1.3)}>
            <p className="mb-4 font-display text-2xl leading-tight font-medium tracking-tight md:text-3xl">
              One home at a time.
            </p>
            <a
              href="#properties"
              className="group inline-flex items-center gap-3 rounded-full bg-card py-1.5 pr-1.5 pl-5 text-sm font-semibold text-primary"
            >
              Explore Properties
              <span className="grid size-9 place-items-center rounded-full bg-accent transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </div>
        </div>

        <a
          href="#about"
          aria-label="Scroll down"
          className="anim-rise absolute bottom-8 left-1/2 hidden h-11 w-7 -translate-x-1/2 justify-center rounded-full border border-primary-foreground/60 pt-2 md:flex"
          style={delay(1.6)}
        >
          <span className="anim-scroll-dot size-1.5 rounded-full bg-primary-foreground" />
        </a>
      </div>
    </section>
  );
}

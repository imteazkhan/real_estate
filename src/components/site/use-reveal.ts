import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

/**
 * Scroll-triggered entrances for everything inside the returned ref:
 * data-line (masked headline line), data-reveal (fade up), data-mask (image wipe).
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const run = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
        const targets = Array.from(root.querySelectorAll(selector));
        if (!targets.length) return;
        gsap.fromTo(targets, from, {
          ...to,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: { trigger: targets[0] as Element, start: "top 88%", once: true },
        });
      };
      run("[data-line]", { yPercent: 112 }, { yPercent: 0, duration: 1.1 });
      run("[data-reveal]", { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1 });
      run(
        "[data-mask]",
        { clipPath: "inset(100% 0% 0% 0% round 1rem)" },
        { clipPath: "inset(0% 0% 0% 0% round 1rem)", duration: 1.3 },
      );
    });

    return () => mm.revert();
  }, []);

  return ref;
}

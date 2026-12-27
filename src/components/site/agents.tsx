import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Linkedin, Mail, Phone, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import a1 from "@/assets/agent-1.webp";
import a2 from "@/assets/agent-2.webp";
import a3 from "@/assets/agent-3.webp";
import a4 from "@/assets/agent-4.webp";
import a5 from "@/assets/agent-5.webp";
import { cn } from "@/lib/utils";
import { useReveal } from "./use-reveal";

/** Demonstration profiles until real agents are provided. */
const AGENTS = [
  { name: "Farhana Rahman", role: "Senior Property Advisor", years: 9, rating: 4.9, photo: a1 },
  { name: "Tanvir Ahmed", role: "Luxury Sales Lead", years: 12, rating: 4.8, photo: a2 },
  { name: "Nusrat Jahan", role: "Rental Specialist", years: 6, rating: 4.9, photo: a3 },
  { name: "Mahmudul Hasan", role: "Investment Consultant", years: 10, rating: 4.7, photo: a4 },
  { name: "Sadia Karim", role: "Client Relations Manager", years: 5, rating: 4.8, photo: a5 },
];

const GAP = 20;

export function Agents({ onContact }: { onContact: (agentName: string) => void }) {
  const ref = useReveal<HTMLElement>();
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);
  const [active, setActive] = useState(1);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const narrow = width < 640;
  const big = narrow ? Math.min(width * 0.8, 320) : Math.min(width * 0.36, 400);
  const small = narrow ? big * 0.78 : Math.max(Math.min(width * 0.23, 260), 200);
  const total = big + (AGENTS.length - 1) * (small + GAP);
  const centred = active * (small + GAP) + big / 2 - width / 2;
  // Phones keep the chosen card centred; wider screens stop at the ends of the row.
  const offset = narrow ? centred : Math.max(0, Math.min(centred, total - width));
  const go = (step: number) => setActive((i) => (i + step + AGENTS.length) % AGENTS.length);
  const spring = { type: "spring", stiffness: 190, damping: 27 } as const;

  return (
    <section ref={ref} id="agents" aria-labelledby="agents-title" className="py-24 md:py-32">
      <div className="shell">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="agents-title" className="display-lg">
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-line className="block">
                  Meet Our Expert Agents
                </span>
              </span>
            </h2>
            <p data-reveal className="mt-3 text-sm text-muted-foreground">
              Demonstration profiles.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            {[
              { label: "Previous agent", step: -1, Icon: ChevronLeft },
              { label: "Next agent", step: 1, Icon: ChevronRight },
            ].map(({ label, step, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => go(step)}
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-108 md:size-12"
              >
                <Icon className="size-5" />
              </button>
            ))}
          </div>
        </div>

        <div ref={viewport} className="-my-6 mt-8 overflow-x-clip py-6">
          <motion.ul
            className="flex touch-pan-y items-center"
            style={{ gap: GAP, height: big * 1.08 + 190 }}
            animate={{ x: -offset }}
            transition={spring}
            onPanEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 50) go(info.offset.x < 0 ? 1 : -1);
            }}
          >
            {AGENTS.map((agent, i) => {
              const on = i === active;
              return (
                <motion.li
                  key={agent.name}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-3xl bg-card p-3",
                    on && "shadow-soft",
                  )}
                  initial={false}
                  animate={{ width: on ? big : small }}
                  transition={spring}
                  onClick={() => setActive(i)}
                  aria-current={on ? "true" : undefined}
                >
                  <motion.div
                    className="overflow-hidden rounded-2xl bg-secondary"
                    initial={false}
                    animate={{ height: on ? big * 1.02 : small * 0.95 }}
                    transition={spring}
                  >
                    <motion.img
                      src={agent.photo}
                      alt={`Portrait of ${agent.name}`}
                      loading="lazy"
                      draggable={false}
                      className="size-full object-cover object-top"
                      initial={false}
                      animate={{ scale: on ? 1.04 : 1 }}
                      transition={{ duration: 0.8 }}
                    />
                  </motion.div>
                  <div className="px-2 pt-3 pb-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="min-w-0 truncate text-[15px] font-bold tracking-tight">
                        <button type="button" className="cursor-pointer">
                          {agent.name}
                        </button>
                      </h3>
                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {agent.years} yrs
                      </span>
                    </div>
                    <p className="truncate text-[12px] text-muted-foreground">{agent.role}</p>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <p
                        className="flex items-center gap-1 text-[12px] font-semibold"
                        aria-label={`Rated ${agent.rating} out of 5`}
                      >
                        <Star className="size-3.5 fill-primary" /> {agent.rating}
                      </p>
                      <button
                        type="button"
                        onClick={() => onContact(agent.name)}
                        aria-label={`Contact ${agent.name}`}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[12px] font-medium text-primary-foreground"
                      >
                        <Phone className="size-3" /> Contact
                      </button>
                    </div>
                    <motion.div
                      className="flex gap-2 overflow-hidden"
                      initial={false}
                      animate={{ height: on ? 48 : 0, opacity: on ? 1 : 0 }}
                      transition={spring}
                      inert={!on}
                    >
                      <button
                        type="button"
                        onClick={() => onContact(agent.name)}
                        aria-label={`Email ${agent.name}`}
                        className="mt-3 grid size-9 cursor-pointer place-items-center rounded-full bg-background"
                      >
                        <Mail className="size-4" />
                      </button>
                      <a
                        href="https://www.linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${agent.name} on LinkedIn`}
                        className="mt-3 grid size-9 place-items-center rounded-full bg-background"
                      >
                        <Linkedin className="size-4" />
                      </a>
                    </motion.div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

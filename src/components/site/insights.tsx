import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis } from "recharts";

import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";
import { useReveal } from "./use-reveal";

const YEARS = ["'16", "'17", "'18", "'19", "'20", "'21", "'22", "'23", "'24", "'25", "'26"];
const series = (values: number[]) => values.map((v, i) => ({ year: YEARS[i] ?? "", v }));

/** Demonstration figures until real market data is provided. */
const STATS = [
  {
    label: "Property Growth",
    value: 19,
    format: (n: number) => `${Math.round(n)}%`,
    note: "+3.1 pts on last year",
    data: series([42, 55, 48, 62, 51, 68, 74, 63, 80, 71, 88]),
  },
  {
    label: "Average Property Value",
    value: 8.2,
    format: (n: number) => `৳${n.toFixed(1)} Cr`,
    note: "Across premium listings",
    data: series([50, 58, 72, 54, 66, 49, 76, 61, 84, 70, 92]),
    featured: true,
  },
  {
    label: "Investment Return",
    value: 14,
    format: (n: number) => `${Math.round(n)}%`,
    note: "Gross, yearly",
    data: series([60, 52, 66, 57, 70, 59, 73, 65, 78, 90, 72]),
  },
];

function CappedBar({ x = 0, y = 0, width = 0, height = 0 }) {
  if (height <= 0) return null;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={2} className="fill-secondary" />
      <rect x={x} y={y} width={width} height={3} rx={1.5} className="fill-primary" />
    </g>
  );
}

function StatCard({ stat }: { stat: (typeof STATS)[number] }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(stat.value);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, stat.value, { duration: 1.6, ease: "easeOut", onUpdate: setShown });
    return () => controls.stop();
  }, [inView, reduced, stat.value]);

  return (
    <article
      ref={ref}
      data-reveal
      className={cn(
        "rounded-3xl bg-card p-7 transition-shadow duration-500 hover:shadow-soft",
        stat.featured && "shadow-soft md:pt-16",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-sans text-[13px] text-muted-foreground">{stat.label}</h3>
        <span className="size-2 rounded-full bg-accent ring-4 ring-accent/30" />
      </div>
      <p className="mt-3 font-display text-5xl font-extrabold tracking-[-0.045em] tabular-nums">
        {stat.format(shown)}
      </p>
      <p className="mt-1 text-[12px] text-muted-foreground">{stat.note}</p>
      <div
        className="mt-8 h-36"
        role="img"
        aria-label={`Illustrative bar chart of ${stat.label.toLowerCase()} from 2016 to 2026`}
      >
        {inView && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stat.data} barCategoryGap="28%" accessibilityLayer={false}>
              <XAxis
                dataKey="year"
                axisLine={false}
                tickLine={false}
                interval={1}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              />
              <Bar
                dataKey="v"
                shape={<CappedBar />}
                isAnimationActive={!reduced}
                animationDuration={1400}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </article>
  );
}

export function Insights() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} aria-labelledby="insights-title" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[10%] bottom-10 h-64 rounded-full bg-accent/35 blur-[110px]"
      />
      <div className="shell relative">
        <SectionHeading id="insights-title" lines={["See What We Offer", "and How It Works"]}>
          <p>
            We shortlist, verify papers, arrange visits and negotiate, with the market picture in
            front of you at every step.
          </p>
          <p className="mt-4 inline-block rounded-full bg-card px-3.5 py-1 text-xs font-medium text-foreground">
            Demonstration data, not real market figures
          </p>
        </SectionHeading>
        <div className="mt-14 grid items-end gap-5 md:grid-cols-3">
          {STATS.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

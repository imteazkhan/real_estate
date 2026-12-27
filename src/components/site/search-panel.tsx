import { motion } from "framer-motion";
import { Heart, Search } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BEDROOM_OPTIONS,
  BUDGETS,
  LOCATIONS,
  PROPERTY_TYPES,
  type Filters,
  type Mode,
} from "@/lib/listings";
import { cn } from "@/lib/utils";
import { useReveal } from "./use-reveal";

const ANY = "any";

interface Props {
  filters: Filters;
  onApply: (filters: Filters, scroll: boolean) => void;
  savedOnly: boolean;
  savedCount: number;
  onToggleSaved: () => void;
}

function Field(props: {
  label: string;
  value: string | undefined;
  anyLabel: string;
  options: { value: string; label: string }[];
  onChange: (value: string | undefined) => void;
}) {
  return (
    <div>
      <span className="mb-2 block text-[13px] font-medium">{props.label}</span>
      <Select
        value={props.value ?? ANY}
        onValueChange={(v) => props.onChange(v === ANY ? undefined : v)}
      >
        <SelectTrigger
          aria-label={props.label}
          className="h-12 rounded-xl border-0 bg-background px-4 shadow-none focus:ring-2"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="rounded-xl p-1 shadow-soft">
          <SelectItem value={ANY} className="rounded-lg py-2.5">
            {props.anyLabel}
          </SelectItem>
          {props.options.map((o) => (
            <SelectItem key={o.value} value={o.value} className="rounded-lg py-2.5">
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function SearchPanel({ filters, onApply, savedOnly, savedCount, onToggleSaved }: Props) {
  const ref = useReveal<HTMLElement>();
  const [draft, setDraft] = useState<Filters>(filters);
  useEffect(() => setDraft(filters), [filters]);

  const setMode = (mode: Mode) => onApply({ ...draft, mode, budget: undefined }, false);
  const chips = [undefined, ...PROPERTY_TYPES];

  return (
    <section ref={ref} id="search" aria-labelledby="search-title" className="shell">
      <form
        data-reveal
        onSubmit={(e) => {
          e.preventDefault();
          onApply(draft, true);
        }}
        className="rounded-3xl bg-card p-6 shadow-soft md:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="search-title" className="text-2xl font-bold tracking-tight md:text-3xl">
            Find the Best Place
          </h2>
          <div
            role="group"
            aria-label="Buy or rent"
            className="flex rounded-full bg-background p-1"
          >
            {(["buy", "rent"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={filters.mode === mode}
                onClick={() => setMode(mode)}
                className={cn(
                  "relative cursor-pointer rounded-full px-7 py-2 text-sm font-medium capitalize transition-colors",
                  filters.mode === mode ? "text-primary-foreground" : "text-muted-foreground",
                )}
              >
                {filters.mode === mode && (
                  <motion.span
                    layoutId="mode-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative">{mode}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field
            label="Location"
            anyLabel="All locations"
            value={draft.location}
            options={LOCATIONS.map((l) => ({ value: l, label: l }))}
            onChange={(location) => setDraft({ ...draft, location })}
          />
          <Field
            label="Property Type"
            anyLabel="All types"
            value={draft.type}
            options={PROPERTY_TYPES.map((t) => ({ value: t, label: t }))}
            onChange={(type) => setDraft({ ...draft, type })}
          />
          <Field
            label="Budget Range"
            anyLabel="Any budget"
            value={draft.budget}
            options={BUDGETS[draft.mode].map((b) => ({ value: b.id, label: b.label }))}
            onChange={(budget) => setDraft({ ...draft, budget })}
          />
          <Field
            label="Bedrooms"
            anyLabel="Any"
            value={draft.beds ? String(draft.beds) : undefined}
            options={BEDROOM_OPTIONS.map((n) => ({ value: String(n), label: `${n}+ bedrooms` }))}
            onChange={(beds) => setDraft({ ...draft, beds: beds ? Number(beds) : undefined })}
          />
        </div>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1 text-[13px]">
            <span className="mr-2 font-semibold">Filter:</span>
            {chips.map((type) => (
              <button
                key={type ?? "all"}
                type="button"
                aria-pressed={filters.type === type}
                onClick={() => onApply({ ...draft, type }, false)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1.5 transition-colors",
                  filters.type === type ? "bg-accent" : "text-muted-foreground hover:bg-secondary",
                )}
              >
                {type ?? "All"}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={savedOnly}
              onClick={onToggleSaved}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors",
                savedOnly ? "bg-accent" : "text-muted-foreground hover:bg-secondary",
              )}
            >
              <Heart className="size-3.5" /> Saved ({savedCount})
            </button>
          </div>
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <Search className="size-4" /> Search Properties
          </button>
        </div>
      </form>
    </section>
  );
}

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bath, BedDouble, Heart, Ruler } from "lucide-react";

import { formatPrice, type Listing, type Mode } from "@/lib/listings";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";
import { useReveal } from "./use-reveal";

interface Props {
  listings: Listing[];
  mode: Mode;
  filtered: boolean;
  savedOnly: boolean;
  saved: string[];
  onToggleSaved: (id: string) => void;
  onView: (listing: Listing) => void;
  onClear: () => void;
}

function PropertyCard({
  listing,
  saved,
  onToggleSaved,
  onView,
}: {
  listing: Listing;
  saved: boolean;
  onToggleSaved: (id: string) => void;
  onView: (listing: Listing) => void;
}) {
  return (
    <article className="group relative h-full rounded-3xl bg-card p-2.5 transition-[translate,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-soft">
      <div className="relative overflow-hidden rounded-2xl bg-secondary">
        <img
          src={listing.image}
          alt={`${listing.name}, ${listing.area}`}
          loading="lazy"
          width={960}
          height={720}
          className="aspect-4/3 w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
        />
        <span className="absolute top-3 left-3 rounded-full bg-card/90 px-3 py-1 text-[11px] font-medium">
          For {listing.mode === "buy" ? "sale" : "rent"} · {listing.type}
        </span>
        <motion.button
          type="button"
          whileTap={{ scale: 0.75 }}
          aria-pressed={saved}
          aria-label={`${saved ? "Remove" : "Save"} ${listing.name}`}
          onClick={() => onToggleSaved(listing.id)}
          className="absolute top-2 right-2 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-card"
        >
          <motion.span
            key={String(saved)}
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 14 }}
          >
            <Heart className={cn("size-4", saved && "fill-primary")} />
          </motion.span>
        </motion.button>
      </div>

      <div className="px-2.5 pt-4 pb-2">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[17px] font-bold tracking-tight">{listing.name}</h3>
            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
              {listing.area}, {listing.city}
            </p>
          </div>
          <p className="font-display text-[15px] font-bold whitespace-nowrap">
            {formatPrice(listing.price, listing.mode)}
          </p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <BedDouble className="size-3.5" /> {listing.beds} Beds
          </li>
          <li className="flex items-center gap-1.5">
            <Bath className="size-3.5" /> {listing.baths} Baths
          </li>
          <li className="flex items-center gap-1.5">
            <Ruler className="size-3.5" /> {listing.sqft.toLocaleString("en-IN")} sq ft
          </li>
        </ul>

        {/* The ::after stretches this button over the whole card. */}
        <button
          type="button"
          onClick={() => onView(listing)}
          aria-label={`View details of ${listing.name}`}
          className="mt-4 flex w-full cursor-pointer items-center justify-between border-t pt-3.5 text-[13px] font-semibold after:absolute after:inset-0 after:rounded-3xl"
        >
          View Details
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
        </button>
      </div>
    </article>
  );
}

export function Featured(props: Props) {
  const ref = useReveal<HTMLElement>();
  const { listings, saved } = props;

  return (
    <section
      ref={ref}
      id="properties"
      aria-labelledby="properties-title"
      className="shell py-24 md:py-36"
    >
      <SectionHeading id="properties-title" lines={["Explore Our", "Premier Houses"]}>
        <p>
          Each listing offers distinctive features, careful construction and a well-connected
          address. Listings shown are demonstration data.
        </p>
      </SectionHeading>

      <div className="mt-8 flex min-h-9 flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p aria-live="polite">
          {listings.length} {props.savedOnly && "saved "}
          {listings.length === 1 ? "home" : "homes"}
          {!props.savedOnly && (props.mode === "buy" ? " for sale" : " for rent")}
        </p>
        {props.filtered && (
          <button
            type="button"
            onClick={props.onClear}
            className="cursor-pointer font-semibold text-foreground underline underline-offset-4"
          >
            Clear filters
          </button>
        )}
      </div>

      <motion.ul layout className="relative mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {listings.map((listing, i) => (
            <motion.li
              key={listing.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px" }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <PropertyCard
                listing={listing}
                saved={saved.includes(listing.id)}
                onToggleSaved={props.onToggleSaved}
                onView={props.onView}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {listings.length === 0 && (
        <div className="rounded-3xl bg-card px-6 py-16 text-center">
          <p className="font-display text-2xl font-bold tracking-tight">No homes match yet.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Widen your budget or location, or clear the filters.
          </p>
        </div>
      )}
    </section>
  );
}

import p1 from "@/assets/property-1.webp";
import p2 from "@/assets/property-2.webp";
import p3 from "@/assets/property-3.webp";
import p4 from "@/assets/property-4.webp";
import p5 from "@/assets/property-5.webp";
import p6 from "@/assets/property-6.webp";
import p7 from "@/assets/property-7.webp";
import p8 from "@/assets/property-8.webp";
import p9 from "@/assets/property-9.webp";

export type Mode = "buy" | "rent";

export const LOCATIONS = ["Dhaka", "Chattogram", "Sylhet", "Cox's Bazar"] as const;
export const PROPERTY_TYPES = ["Apartment", "Villa", "House"] as const;
export const BEDROOM_OPTIONS = [2, 3, 4, 5] as const;

export interface Listing {
  id: string;
  name: string;
  area: string;
  city: (typeof LOCATIONS)[number];
  type: (typeof PROPERTY_TYPES)[number];
  mode: Mode;
  /** Sale price, or monthly rent, in Bangladeshi taka. */
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  description: string;
}

export interface BudgetRange {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const BUDGETS: Record<Mode, BudgetRange[]> = {
  buy: [
    { id: "under-2cr", label: "Under ৳2 Crore", min: 0, max: 20_000_000 },
    { id: "2-5cr", label: "৳2 – 5 Crore", min: 20_000_000, max: 50_000_000 },
    { id: "over-5cr", label: "Above ৳5 Crore", min: 50_000_000, max: Infinity },
  ],
  rent: [
    { id: "under-60k", label: "Under ৳60,000", min: 0, max: 60_000 },
    { id: "60k-120k", label: "৳60,000 – 1.2 Lakh", min: 60_000, max: 120_000 },
    { id: "over-120k", label: "Above ৳1.2 Lakh", min: 120_000, max: Infinity },
  ],
};

/** Demonstration listings, to be replaced with real ones. */
export const LISTINGS: Listing[] = [
  {
    id: "gulshan-skyline",
    name: "Gulshan Skyline Residence",
    area: "Gulshan 2",
    city: "Dhaka",
    type: "Apartment",
    mode: "buy",
    price: 48_500_000,
    beds: 4,
    baths: 4,
    sqft: 3200,
    image: p1,
    description:
      "A full-floor apartment on a tree-lined Gulshan street, with planted balconies, cross ventilation and a quiet, private lift lobby.",
  },
  {
    id: "baridhara-villa",
    name: "Baridhara Garden Villa",
    area: "Baridhara",
    city: "Dhaka",
    type: "Villa",
    mode: "buy",
    price: 125_000_000,
    beds: 5,
    baths: 6,
    sqft: 5400,
    image: p2,
    description:
      "A two-storey glass-walled villa that opens onto a private lawn and lap pool, a rare garden home inside the diplomatic quarter.",
  },
  {
    id: "purbachal-courtyard",
    name: "Purbachal Courtyard House",
    area: "Purbachal",
    city: "Dhaka",
    type: "House",
    mode: "buy",
    price: 29_000_000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    image: p3,
    description:
      "Exposed brick, deep verandas and a green courtyard: a Bengal-modern house designed to stay cool through summer.",
  },
  {
    id: "khulshi-hill",
    name: "Khulshi Hill Villa",
    area: "Khulshi",
    city: "Chattogram",
    type: "Villa",
    mode: "buy",
    price: 67_500_000,
    beds: 5,
    baths: 5,
    sqft: 4600,
    image: p4,
    description:
      "Stepped terraces follow the hillside, giving every floor its own view across the city to the river.",
  },
  {
    id: "dhanmondi-lake",
    name: "Dhanmondi Lake Apartment",
    area: "Dhanmondi",
    city: "Dhaka",
    type: "Apartment",
    mode: "buy",
    price: 23_500_000,
    beds: 3,
    baths: 3,
    sqft: 1950,
    image: p5,
    description:
      "A lake-facing apartment with long balconies and morning light, minutes from schools, clinics and cafés.",
  },
  {
    id: "sylhet-retreat",
    name: "Tea Valley Retreat",
    area: "Lakkatura",
    city: "Sylhet",
    type: "House",
    mode: "buy",
    price: 18_500_000,
    beds: 3,
    baths: 3,
    sqft: 2400,
    image: p6,
    description:
      "A timber-and-glass house looking over tea gardens, made for slow mornings and long weekends.",
  },
  {
    id: "banani-loft",
    name: "Banani Urban Loft",
    area: "Banani",
    city: "Dhaka",
    type: "Apartment",
    mode: "rent",
    price: 95_000,
    beds: 2,
    baths: 2,
    sqft: 1400,
    image: p7,
    description:
      "A furnished loft behind warm timber screens, with a shared rooftop garden and easy access to Banani's restaurants.",
  },
  {
    id: "bashundhara-family",
    name: "Bashundhara Family Flat",
    area: "Bashundhara R/A",
    city: "Dhaka",
    type: "Apartment",
    mode: "rent",
    price: 48_000,
    beds: 3,
    baths: 3,
    sqft: 1650,
    image: p8,
    description:
      "A bright family flat with wide balconies in a planned neighbourhood close to universities and shopping.",
  },
  {
    id: "coxs-sea-house",
    name: "Marine Drive Sea House",
    area: "Marine Drive",
    city: "Cox's Bazar",
    type: "House",
    mode: "rent",
    price: 180_000,
    beds: 4,
    baths: 4,
    sqft: 3000,
    image: p9,
    description:
      "A beachfront house with a timber deck facing the Bay of Bengal, available on monthly lease.",
  },
];

export interface Filters {
  mode: Mode;
  location?: string | undefined;
  type?: string | undefined;
  budget?: string | undefined;
  /** Minimum number of bedrooms. */
  beds?: number | undefined;
}

export function filterListings(listings: Listing[], filters: Filters): Listing[] {
  const range = BUDGETS[filters.mode].find((b) => b.id === filters.budget);
  return listings.filter(
    (l) =>
      l.mode === filters.mode &&
      (!filters.location || l.city === filters.location) &&
      (!filters.type || l.type === filters.type) &&
      (!filters.beds || l.beds >= filters.beds) &&
      (!range || (l.price >= range.min && l.price < range.max)),
  );
}

const grouped = new Intl.NumberFormat("en-IN");

export function formatPrice(price: number, mode: Mode): string {
  if (mode === "rent") return `৳${grouped.format(price)}/mo`;
  if (price >= 10_000_000) return `৳${Number((price / 10_000_000).toFixed(2))} Cr`;
  return `৳${Number((price / 100_000).toFixed(2))} Lakh`;
}

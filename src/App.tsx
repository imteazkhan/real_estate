import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";

import { Agents } from "@/components/site/agents";
import { Contact } from "@/components/site/contact";
import { AgentDialog, PropertyDialog } from "@/components/site/dialogs";
import { Featured } from "@/components/site/featured";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Insights } from "@/components/site/insights";
import { Intro } from "@/components/site/intro";
import { SearchPanel } from "@/components/site/search-panel";
import { Showcase } from "@/components/site/showcase";
import { filterListings, LISTINGS, type Filters, type Listing } from "@/lib/listings";
import { useFilters } from "@/lib/use-filters";

const SAVED_KEY = "verdara:saved";

function readSaved(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
    return Array.isArray(stored) ? stored.filter((x) => typeof x === "string") : [];
  } catch {
    // Unreadable or blocked storage: start with nothing saved.
    return [];
  }
}

export default function App() {
  const [filters, setFilters] = useFilters();
  const [saved, setSaved] = useState(readSaved);
  const [savedOnly, setSavedOnly] = useState(false);
  const [viewing, setViewing] = useState<Listing | null>(null);
  const [agent, setAgent] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch {
      // Saving still works for this visit.
    }
  }, [saved]);

  const toggleSaved = (id: string) =>
    setSaved((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );

  // Saved homes are shown from both the buy and rent lists.
  const listings = savedOnly
    ? LISTINGS.filter((l) => saved.includes(l.id))
    : filterListings(LISTINGS, filters);
  const filtered =
    savedOnly || !!(filters.location || filters.type || filters.budget || filters.beds);

  const apply = (next: Filters, scroll: boolean) => {
    setSavedOnly(false);
    setFilters(next);
    if (scroll) document.getElementById("properties")?.scrollIntoView();
  };

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Intro />
        <SearchPanel
          filters={filters}
          onApply={apply}
          savedOnly={savedOnly}
          savedCount={saved.length}
          onToggleSaved={() => setSavedOnly((v) => !v)}
        />
        <Featured
          listings={listings}
          mode={filters.mode}
          filtered={filtered}
          savedOnly={savedOnly}
          saved={saved}
          onToggleSaved={toggleSaved}
          onView={setViewing}
          onClear={() => apply({ mode: filters.mode }, false)}
        />
        <Insights />
        <Agents onContact={setAgent} />
        <Showcase onExplore={() => apply({ mode: "buy" }, true)} />
        <Contact />
      </main>
      <Footer onCategory={(type) => apply({ mode: "buy", type }, true)} />
      <PropertyDialog listing={viewing} onClose={() => setViewing(null)} />
      <AgentDialog agent={agent} onClose={() => setAgent(null)} />
    </MotionConfig>
  );
}

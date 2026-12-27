import { useCallback, useEffect, useState } from "react";

import { BEDROOM_OPTIONS, BUDGETS, LOCATIONS, PROPERTY_TYPES, type Filters } from "./listings";

function readFilters(): Filters {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") === "rent" ? "rent" : "buy";
  const beds = Number(params.get("beds"));
  return {
    mode,
    location: LOCATIONS.find((l) => l === params.get("location")),
    type: PROPERTY_TYPES.find((t) => t === params.get("type")),
    budget: BUDGETS[mode].find((b) => b.id === params.get("budget"))?.id,
    beds: BEDROOM_OPTIONS.find((n) => n === beds),
  };
}

/** Search filters kept in the URL, so a filtered view can be shared or reloaded. */
export function useFilters() {
  const [filters, setFilters] = useState(readFilters);

  useEffect(() => {
    const sync = () => setFilters(readFilters());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const apply = useCallback((next: Filters) => {
    const params = new URLSearchParams();
    if (next.mode === "rent") params.set("mode", "rent");
    if (next.location) params.set("location", next.location);
    if (next.type) params.set("type", next.type);
    if (next.budget) params.set("budget", next.budget);
    if (next.beds) params.set("beds", String(next.beds));
    const query = params.toString();
    window.history.replaceState(null, "", window.location.pathname + (query ? `?${query}` : ""));
    setFilters(next);
  }, []);

  return [filters, apply] as const;
}

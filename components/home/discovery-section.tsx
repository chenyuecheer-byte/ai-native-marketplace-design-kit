"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, SearchX, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import { Button } from "@/components/ui/button";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { cn } from "@/lib/cn";
import type { Category, Condition } from "@/lib/types";

const conditions: Array<Condition | "All"> = ["All", "Like new", "Good", "Well used"];
const sorts = [
  { value: "fresh", label: "Recently added" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "nearest", label: "Nearest first" },
];

export function DiscoverySection({
  selectedCategory,
  onCategoryChange,
}: {
  selectedCategory: Category | "All";
  onCategoryChange: (category: Category | "All") => void;
}) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [condition, setCondition] = useState<Condition | "All">("All");
  const [sort, setSort] = useState("fresh");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { products } = useMarketplace();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 260);
    return () => window.clearTimeout(timer);
  }, [selectedCategory, condition, sort, query]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesCondition = condition === "All" || product.condition === condition;
      const matchesQuery =
        !normalizedQuery ||
        [product.title, product.category, product.location, product.description, ...product.tags]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesCondition && matchesQuery;
    });

    return [...result].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "nearest") return a.distanceKm - b.distanceKm;
      return 0;
    });
  }, [products, selectedCategory, condition, query, sort]);

  const hasActiveFilters = selectedCategory !== "All" || condition !== "All" || query.trim().length > 0;

  const resetFilters = () => {
    onCategoryChange("All");
    setCondition("All");
    setQuery("");
    setSort("fresh");
  };

  return (
    <section className="discovery" id="fresh" aria-labelledby="discovery-heading">
      <div className="container">
        <div className="section-heading section-heading--split">
          <div>
            <span className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Curated for discovery</span>
            <h2 id="discovery-heading">Fresh near you</h2>
          </div>
          <p>Good finds, honestly described. Every listing includes condition, seller context and a clear way to connect.</p>
        </div>

        <div className="discovery-toolbar">
          <button
            type="button"
            className={cn("filter-trigger", filtersOpen && "is-active")}
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            aria-controls="discovery-filters"
          >
            <SlidersHorizontal size={17} aria-hidden="true" />
            Filters
            {hasActiveFilters && <span className="filter-trigger__dot" aria-label="Filters active" />}
          </button>
          <div className="condition-filter" role="group" aria-label="Filter by condition">
            {conditions.map((item) => (
              <button
                key={item}
                type="button"
                className={cn("condition-pill", condition === item && "is-active")}
                onClick={() => setCondition(item)}
                aria-pressed={condition === item}
              >
                {item === "All" ? "All conditions" : item}
              </button>
            ))}
          </div>
          <div className="sort-control">
            <label htmlFor="sort-products" className="sr-only">Sort products</label>
            <select id="sort-products" value={sort} onChange={(event) => setSort(event.target.value)}>
              {sorts.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </div>
        </div>

        {filtersOpen && (
          <div className="discovery-filters" id="discovery-filters">
            <div className="discovery-filters__query">
              <label htmlFor="result-query">Search within results</label>
              <div>
                <input id="result-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. Tiong Bahru" />
                {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear query"><X size={15} /></button>}
              </div>
            </div>
            <div className="discovery-filters__summary">
              <span><strong>{filteredProducts.length}</strong> finds match your filters</span>
              {hasActiveFilters && <button type="button" onClick={resetFilters}>Clear all</button>}
            </div>
          </div>
        )}

        {query.trim() && (
          <div className="active-query">
            <span>Results for <strong>“{query}”</strong></span>
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={15} /> Clear</button>
          </div>
        )}

        <div className="discovery__count" aria-live="polite">
          <span>{loading ? "Finding good things…" : `${filteredProducts.length} ${filteredProducts.length === 1 ? "find" : "finds"}`}</span>
          <span>{selectedCategory === "All" ? "Across Singapore" : selectedCategory}</span>
        </div>

        {loading ? (
          <div className="product-grid" aria-label="Loading products">
            {[0, 1, 2, 3, 4, 5].map((item) => <ProductCardSkeleton key={item} />)}
          </div>
        ) : filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <StatePanel
            icon={SearchX}
            tone="empty"
            title="No good things here yet"
            description="Try a broader search, another condition, or explore all categories. New finds are added all the time."
            action={<Button variant="secondary" onClick={resetFilters}>Clear filters</Button>}
          />
        )}
      </div>
    </section>
  );
}

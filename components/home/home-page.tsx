"use client";

import { Suspense, useState } from "react";
import { ArrowRight, Leaf } from "lucide-react";
import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { CategoryRail } from "@/components/home/category-rail";
import { DiscoverySection } from "@/components/home/discovery-section";
import { CuratedStory } from "@/components/home/curated-story";
import { buttonClass } from "@/components/ui/button";
import type { Category } from "@/lib/types";

function DiscoveryFallback() {
  return (
    <section className="discovery">
      <div className="container">
        <div className="section-heading section-heading--split"><div><h2>Fresh near you</h2></div></div>
        <div className="product-grid">
          {[0, 1, 2, 3].map((item) => <div key={item} className="product-card product-card--skeleton" />)}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");

  return (
    <>
      <Hero />
      <CategoryRail selected={selectedCategory} onSelect={setSelectedCategory} />
      <Suspense fallback={<DiscoveryFallback />}>
        <DiscoverySection selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
      </Suspense>
      <CuratedStory />
      <section className="sell-cta">
        <div className="container sell-cta__inner">
          <div>
            <span className="eyebrow"><Leaf size={14} aria-hidden="true" /> Give it another chapter</span>
            <h2>Something ready for<br />its next home?</h2>
          </div>
          <p>List it in a few thoughtful steps. Add the honest details, set a fair price and meet someone who will love it next.</p>
          <Link href="/sell" className={buttonClass({ variant: "accent", size: "lg" })}>
            Start a listing <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

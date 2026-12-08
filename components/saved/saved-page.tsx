"use client";

import Link from "next/link";
import { ArrowRight, Heart, Search, Trash2 } from "lucide-react";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { ProductGrid } from "@/components/product/product-grid";
import { buttonClass } from "@/components/ui/button";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";

export function SavedPage() {
  const { products, favoriteIds, hydrated } = useMarketplace();
  const saved = products.filter((product) => favoriteIds.includes(product.id));

  return (
    <div className="saved-page">
      <div className="container">
        <header className="saved-header">
          <div>
            <span className="eyebrow"><Heart size={14} aria-hidden="true" /> Your collection</span>
            <h1>Saved finds</h1>
            <p>Keep the good things you are considering in one considered place.</p>
          </div>
          <Link href="/" className={buttonClass({ variant: "secondary", size: "md" })}><Search size={16} /> Keep exploring</Link>
        </header>

        {!hydrated ? (
          <div className="product-grid">{[0, 1, 2, 3].map((item) => <ProductCardSkeleton key={item} />)}</div>
        ) : saved.length > 0 ? (
          <>
            <div className="saved-toolbar">
              <span>{saved.length} {saved.length === 1 ? "find" : "finds"} saved</span>
              <span><Trash2 size={14} /> Saved locally in this browser</span>
            </div>
            <ProductGrid products={saved} />
          </>
        ) : (
          <StatePanel
            icon={Heart}
            tone="empty"
            title="A little space for good things"
            description="Tap the heart on any find to keep it here. Saved items make it easier to compare condition, price and distance later."
            action={<Link href="/" className={buttonClass({ variant: "primary", size: "md" })}>Explore finds <ArrowRight size={16} /></Link>}
          />
        )}
      </div>
    </div>
  );
}

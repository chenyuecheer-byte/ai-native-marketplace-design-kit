"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { ProductArt } from "@/components/product/product-art";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/types";

const views = ["Front", "Detail", "Scale"];

export function ProductGallery({ product }: { product: Product }) {
  const [activeView, setActiveView] = useState(0);

  return (
    <div className="product-gallery">
      <div className={cn("product-gallery__main", `product-gallery__main--view-${activeView}`)}>
        <ProductArt
          kind={product.art}
          title={product.title}
          color={product.color}
          accent={product.accent}
          className="product-gallery__art"
          large
          imageSrc={product.imageSrc}
          imageAlt={product.imageAlt}
        />
        <span className="product-gallery__count">{activeView + 1} / {views.length}</span>
        <button type="button" className="product-gallery__expand" aria-label="Open larger image">
          <Maximize2 size={17} />
        </button>
      </div>
      <div className="product-gallery__thumbs" role="group" aria-label="Product image views">
        {views.map((view, index) => (
          <button
            key={view}
            type="button"
            className={cn("product-gallery__thumb", activeView === index && "is-active")}
            onClick={() => setActiveView(index)}
            aria-pressed={activeView === index}
            aria-label={`Show ${view.toLowerCase()} view`}
          >
            <ProductArt kind={product.art} title={`${product.title} ${view}`} color={product.color} accent={product.accent} className="product-gallery__thumb-art" imageSrc={product.imageSrc} imageAlt={product.imageAlt} />
            <span>{view}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

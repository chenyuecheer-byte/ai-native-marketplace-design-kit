"use client";

import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { ProductArt } from "@/components/product/product-art";
import { ConditionBadge } from "@/components/ui/badge";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { formatPrice } from "@/lib/data";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/types";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { isFavorite, toggleFavorite } = useMarketplace();
  const favorite = isFavorite(product.id);

  return (
    <article className={cn("product-card", priority && "product-card--priority")} data-testid="product-card" data-product-slug={product.slug}>
      <div className="product-card__visual">
        <Link href={`/listing/${product.slug}`} className="product-card__image-link" aria-label={`View ${product.title}`}>
          <ProductArt kind={product.art} title={product.title} color={product.color} accent={product.accent} className="product-card__art" imageSrc={product.imageSrc} imageAlt={product.imageAlt} />
        </Link>
        <div className="product-card__badges">
          <ConditionBadge condition={product.condition} />
          {product.isFresh && <span className="product-card__fresh">Just in</span>}
        </div>
        <button
          className={cn("favorite-button", favorite && "is-favorite")}
          type="button"
          onClick={() => toggleFavorite(product)}
          aria-label={favorite ? `Remove ${product.title} from saved finds` : `Save ${product.title}`}
          aria-pressed={favorite}
          data-testid="favorite-button"
        >
          <Heart size={19} fill={favorite ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.category}</span>
          <span className="product-card__posted">{product.postedAt}</span>
        </div>
        <h3><Link href={`/listing/${product.slug}`}>{product.title}</Link></h3>
        <div className="product-card__price-row">
          <strong>{formatPrice(product.price)}</strong>
          {product.negotiable && <span>Negotiable</span>}
        </div>
        <div className="product-card__seller">
          <span className="avatar avatar--sm" style={{ backgroundColor: product.seller.tone }}>{product.seller.initials}</span>
          <span>{product.seller.name}</span>
          <span className="product-card__rating">★ {product.seller.rating}</span>
        </div>
        <div className="product-card__location">
          <MapPin size={14} aria-hidden="true" />
          <span>{product.location}</span>
          <span>· {product.distanceKm} km</span>
        </div>
      </div>
    </article>
  );
}

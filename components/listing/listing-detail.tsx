"use client";

import Link from "next/link";
import { ArrowLeft, Check, Heart, MapPin, MessageCircle, PackageCheck, Share2, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { ProductGallery } from "@/components/listing/product-gallery";
import { SellerCard } from "@/components/listing/seller-card";
import { ProductCard } from "@/components/product/product-card";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { Badge, ConditionBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import { formatPrice } from "@/lib/data";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/types";
import { PackageX } from "lucide-react";

const conditionSteps = ["Well used", "Good", "Like new"];

export function ListingDetail({ slug }: { slug: string }) {
  const { products, hydrated, favoriteIds, toggleFavorite, openChat, notify } = useMarketplace();
  const product = products.find((item) => item.slug === slug);

  if (!hydrated) {
    return (
      <div className="container listing-loading">
        <div className="listing-loading__gallery"><ProductCardSkeleton /></div>
        <div className="listing-loading__copy"><ProductCardSkeleton /></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container listing-not-found">
        <StatePanel
          icon={PackageX}
          tone="empty"
          title="This find has moved on"
          description="The listing may have been removed or the link may be incomplete. There are plenty more good things waiting."
          action={<Link href="/" className="ui-button ui-button--primary ui-button--md">Back to explore</Link>}
        />
      </div>
    );
  }

  const favorite = favoriteIds.includes(product.id);
  const conditionLevel = product.condition === "Like new" ? 3 : product.condition === "Good" ? 2 : 1;
  const rankedSimilar = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const score = (item: Product) =>
        (item.category === product.category ? 2 : 0) +
        (item.tags.some((tag) => product.tags.includes(tag)) ? 1 : 0);
      return score(b) - score(a);
    });
  const similar = rankedSimilar.slice(0, 4);

  const shareListing = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify("Listing link copied.", "success");
    } catch {
      notify("Copy the page URL from your browser to share this listing.");
    }
  };

  return (
    <div className="listing-page">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/"><ArrowLeft size={15} aria-hidden="true" /> Explore</Link>
          <span>/</span>
          <Link href={`/?q=${encodeURIComponent(product.category)}`}>{product.category}</Link>
          <span>/</span>
          <span aria-current="page">{product.title}</span>
        </nav>

        <div className="listing-layout">
          <div className="listing-main">
            <ProductGallery product={product} />
            <section className="listing-mobile-summary" aria-labelledby="mobile-listing-title">
              <div className="listing-mobile-summary__badges">
                <ConditionBadge condition={product.condition} />
                {product.isFresh && <Badge tone="accent">Just in</Badge>}
              </div>
              <h1 id="mobile-listing-title">{product.title}</h1>
              <div className="listing-price">
                <strong>{formatPrice(product.price)}</strong>
                {product.negotiable && <span>Negotiable</span>}
              </div>
              <div className="listing-meta">
                <span><MapPin size={15} aria-hidden="true" /> {product.location} · {product.distanceKm} km</span>
                <span>Listed {product.postedAt}</span>
              </div>
            </section>
            <section className="listing-description">
              <div className="listing-section-heading">
                <span className="eyebrow">The story</span>
                <h2>About this find</h2>
              </div>
              <p>{product.description}</p>
              <div className="listing-tags">
                {product.tags.map((tag) => <Badge key={tag} tone="neutral">{tag}</Badge>)}
              </div>
            </section>

            <section className="condition-panel" aria-labelledby="condition-heading">
              <div className="listing-section-heading">
                <span className="eyebrow">Honest condition</span>
                <h2 id="condition-heading">{product.condition}</h2>
              </div>
              <div className="condition-scale">
                {conditionSteps.map((step, index) => (
                  <div key={step} className={cn("condition-scale__step", index < conditionLevel && "is-filled")}>
                    <span />
                    <small>{step}</small>
                  </div>
                ))}
              </div>
              <p>Condition is set by the seller and should be checked in person before payment.</p>
            </section>

            <section className="listing-details" aria-labelledby="details-heading">
              <div className="listing-section-heading">
                <span className="eyebrow">Useful detail</span>
                <h2 id="details-heading">The specifics</h2>
              </div>
              <dl>
                <div><dt>Category</dt><dd>{product.category}</dd></div>
                <div><dt>Condition</dt><dd>{product.condition}</dd></div>
                <div><dt>Dimensions</dt><dd>{product.dimensions ?? "Not specified"}</dd></div>
                <div><dt>Collection</dt><dd>{product.location}</dd></div>
              </dl>
              <div className="delivery-options">
                <div><span><Truck size={17} aria-hidden="true" /></span><div><strong>Delivery</strong><p>{product.delivery.join(" or ")}</p></div></div>
                <div><span><PackageCheck size={17} aria-hidden="true" /></span><div><strong>Ready to go</strong><p>Usually within 2–3 days</p></div></div>
              </div>
            </section>

            <div className="listing-guidance">
              <ShieldCheck size={19} aria-hidden="true" />
              <div><strong>Meet safely, buy confidently.</strong><p>Choose a public place, inspect the item and keep the conversation in Sift. This is a portfolio prototype and payments are not enabled.</p></div>
            </div>
          </div>

          <div className="listing-sidebar">
            <div className="listing-summary">
              <div className="listing-summary__badges">
                <ConditionBadge condition={product.condition} />
                {product.isFresh && <Badge tone="accent">Just in</Badge>}
              </div>
              <h1>{product.title}</h1>
              <div className="listing-price">
                <strong>{formatPrice(product.price)}</strong>
                {product.negotiable && <span>Negotiable</span>}
              </div>
              <div className="listing-meta">
                <span><MapPin size={15} aria-hidden="true" /> {product.location} · {product.distanceKm} km</span>
                <span>Listed {product.postedAt}</span>
              </div>
              <div className="listing-summary__actions">
                <Button variant="primary" size="lg" onClick={() => openChat(product)}>
                  <MessageCircle size={18} aria-hidden="true" /> Message seller
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={() => toggleFavorite(product)}
                  aria-label={favorite ? "Remove from saved finds" : "Save find"}
                  aria-pressed={favorite}
                >
                  <Heart size={19} fill={favorite ? "currentColor" : "none"} />
                </Button>
                <Button variant="secondary" size="icon" onClick={shareListing} aria-label="Share listing">
                  <Share2 size={18} />
                </Button>
              </div>
              <div className="listing-summary__note">
                <Check size={15} aria-hidden="true" /> Make an offer through chat
              </div>
            </div>
            <SellerCard product={product} />
          </div>
        </div>

        {similar.length > 0 && (
          <section className="similar-products" aria-labelledby="similar-heading">
            <div className="section-heading section-heading--split">
              <div><span className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Keep exploring</span><h2 id="similar-heading">You might also like</h2></div>
              <Link href="/" className="text-link">See all finds →</Link>
            </div>
            <div className="product-grid product-grid--four">
              {similar.map((item) => <ProductCard key={item.id} product={item} />)}
            </div>
          </section>
        )}
      </div>

      <div className="mobile-listing-bar">
        <div><strong>{formatPrice(product.price)}</strong><span>{product.condition}</span></div>
        <Button variant="secondary" size="icon" onClick={() => toggleFavorite(product)} aria-label={favorite ? "Remove from saved finds" : "Save find"} aria-pressed={favorite}>
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </Button>
        <Button variant="primary" onClick={() => openChat(product)}><MessageCircle size={17} /> Message</Button>
      </div>
    </div>
  );
}

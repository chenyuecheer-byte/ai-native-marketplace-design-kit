"use client";

import { CalendarDays, MessageCircle, ShieldCheck, Star } from "lucide-react";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

export function SellerCard({ product }: { product: Product }) {
  const { openChat } = useMarketplace();
  return (
    <aside className="seller-card" aria-label="Seller information">
      <div className="seller-card__top">
        <span className="avatar avatar--lg" style={{ backgroundColor: product.seller.tone }}>{product.seller.initials}</span>
        <div>
          <div className="seller-card__name">
            <h2>{product.seller.name}</h2>
            {product.seller.verified && <ShieldCheck size={16} aria-label="Verified seller" />}
          </div>
          <span className="seller-card__joined"><CalendarDays size={13} aria-hidden="true" /> {product.seller.joined}</span>
        </div>
      </div>
      <div className="seller-card__stats">
        <div><span><Star size={14} fill="currentColor" aria-hidden="true" /> {product.seller.rating}</span><small>{product.seller.reviews} reviews</small></div>
        <div><span>~1h</span><small>Response time</small></div>
      </div>
      <div className="seller-card__response">
        <span className="online-dot" aria-hidden="true" />
        {product.seller.responseTime}
      </div>
      <Button variant="primary" size="lg" className="seller-card__button" onClick={() => openChat(product)}>
        <MessageCircle size={18} aria-hidden="true" /> Chat with seller
      </Button>
      <p className="seller-card__safety"><ShieldCheck size={14} aria-hidden="true" /> Never pay before viewing the item.</p>
    </aside>
  );
}

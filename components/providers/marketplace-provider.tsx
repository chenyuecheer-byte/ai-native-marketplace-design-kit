"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products as seedProducts } from "@/lib/data";
import { toSlug } from "@/lib/slug";
import type { Product, PublishedListingInput } from "@/lib/types";

type Toast = {
  id: number;
  message: string;
  tone: "default" | "success" | "error";
};

type MarketplaceContextValue = {
  products: Product[];
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (product: Product) => void;
  addListing: (input: PublishedListingInput) => Product;
  chatProduct: Product | null;
  openChat: (product: Product) => void;
  closeChat: () => void;
  toasts: Toast[];
  notify: (message: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: number) => void;
  hydrated: boolean;
};

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

const FAVORITES_KEY = "sift:favorites";
const LISTINGS_KEY = "sift:published-listings";

const artByCategory: Record<string, Product["art"]> = {
  Electronics: "camera",
  Furniture: "chair",
  Home: "vase",
  Fashion: "jacket",
  Books: "books",
  Kitchen: "coffee",
  Audio: "headphones",
};

const colorByCategory: Record<string, { color: string; accent: string }> = {
  Electronics: { color: "#D9E7CB", accent: "#8AA474" },
  Furniture: { color: "#F2D5C6", accent: "#C98F75" },
  Home: { color: "#E8E0CC", accent: "#A79877" },
  Fashion: { color: "#D5E0EE", accent: "#6A819C" },
  Books: { color: "#F1D9D4", accent: "#BA7B73" },
  Kitchen: { color: "#F4D9B7", accent: "#BA8750" },
  Audio: { color: "#DFE0EE", accent: "#8B8BB3" },
};

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [publishedListings, setPublishedListings] = useState<Product[]>([]);
  const [chatProduct, setChatProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedFavorites = window.localStorage.getItem(FAVORITES_KEY);
      const savedListings = window.localStorage.getItem(LISTINGS_KEY);
      if (savedFavorites) {
        const parsed = JSON.parse(savedFavorites);
        if (Array.isArray(parsed)) setFavoriteIds(parsed.filter((id): id is string => typeof id === "string"));
      }
      if (savedListings) {
        const parsed = JSON.parse(savedListings);
        if (Array.isArray(parsed)) setPublishedListings(parsed);
      }
    } catch {
      // Corrupt local demo data should not block the marketplace.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(LISTINGS_KEY, JSON.stringify(publishedListings));
  }, [publishedListings, hydrated]);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, tone: Toast["tone"] = "default") => {
      const id = Date.now() + Math.random();
      setToasts((current) => [...current, { id, message, tone }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast],
  );

  const toggleFavorite = useCallback(
    (product: Product) => {
      setFavoriteIds((current) => {
        const exists = current.includes(product.id);
        notify(exists ? `Removed “${product.title}” from saved finds.` : `Saved “${product.title}”.`, exists ? "default" : "success");
        return exists ? current.filter((id) => id !== product.id) : [...current, product.id];
      });
    },
    [notify],
  );

  const closeChat = useCallback(() => setChatProduct(null), []);

  const addListing = useCallback((input: PublishedListingInput) => {
    const palette = colorByCategory[input.category] ?? { color: "#E8E0CC", accent: "#A79877" };
    const uniqueSuffix = Date.now().toString(36);
    const product: Product = {
      id: `local-${uniqueSuffix}`,
      slug: `${toSlug(input.title) || "new-listing"}-${uniqueSuffix}`,
      title: input.title.trim(),
      price: input.price,
      condition: input.condition,
      category: input.category,
      location: input.location,
      distanceKm: 0.4,
      postedAt: "Just now",
      description: input.description.trim(),
      art: artByCategory[input.category] ?? "default",
      color: palette.color,
      accent: palette.accent,
      seller: {
        name: "You",
        initials: "YO",
        rating: 5,
        reviews: 0,
        joined: "New seller",
        responseTime: "Usually replies within a day",
        verified: false,
        tone: "#D7FF77",
      },
      likes: 0,
      negotiable: input.negotiable,
      delivery: input.delivery,
      tags: [input.condition, input.category, input.delivery[0]].filter(Boolean),
      isFresh: true,
    };
    setPublishedListings((current) => [product, ...current]);
    return product;
  }, []);

  const allProducts = useMemo(() => [...publishedListings, ...seedProducts], [publishedListings]);

  const value = useMemo<MarketplaceContextValue>(
    () => ({
      products: allProducts,
      favoriteIds,
      isFavorite: (id: string) => favoriteIds.includes(id),
      toggleFavorite,
      addListing,
      chatProduct,
      openChat: setChatProduct,
      closeChat,
      toasts,
      notify,
      dismissToast,
      hydrated,
    }),
    [allProducts, favoriteIds, toggleFavorite, addListing, closeChat, chatProduct, toasts, notify, dismissToast, hydrated],
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) throw new Error("useMarketplace must be used inside MarketplaceProvider");
  return context;
}

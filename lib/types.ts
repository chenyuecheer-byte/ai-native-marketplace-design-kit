export type Condition = "Like new" | "Good" | "Well used";

export type Category =
  | "Electronics"
  | "Furniture"
  | "Home"
  | "Fashion"
  | "Books"
  | "Kitchen"
  | "Audio";

export type ProductArtKind =
  | "camera"
  | "chair"
  | "headphones"
  | "keyboard"
  | "vase"
  | "jacket"
  | "coffee"
  | "books"
  | "speaker"
  | "lamp"
  | "default";

export type Seller = {
  name: string;
  initials: string;
  rating: number;
  reviews: number;
  joined: string;
  responseTime: string;
  verified: boolean;
  tone: string;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  price: number;
  condition: Condition;
  category: Category;
  location: string;
  distanceKm: number;
  postedAt: string;
  description: string;
  art: ProductArtKind;
  color: string;
  accent: string;
  seller: Seller;
  likes: number;
  negotiable: boolean;
  delivery: string[];
  dimensions?: string;
  tags: string[];
  isFresh?: boolean;
  imageSrc?: string;
  imageAlt?: string;
};

export type PublishedListingInput = {
  title: string;
  price: number;
  condition: Condition;
  category: Category;
  location: string;
  description: string;
  delivery: string[];
  negotiable: boolean;
  imageName?: string;
  imageSrc?: string;
  imageAlt?: string;
};

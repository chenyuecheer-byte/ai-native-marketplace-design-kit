import { ProductCardSkeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container loading-page" aria-busy="true" aria-label="Loading page">
      <div className="loading-page__hero">
        <span className="skeleton loading-page__eyebrow" />
        <span className="skeleton loading-page__title" />
        <span className="skeleton loading-page__title loading-page__title--short" />
        <span className="skeleton loading-page__body" />
      </div>
      <div className="product-grid">{[0, 1, 2, 3].map((item) => <ProductCardSkeleton key={item} />)}</div>
    </div>
  );
}

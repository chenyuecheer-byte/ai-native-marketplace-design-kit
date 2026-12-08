import { cn } from "@/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return <span className={cn("skeleton", className)} aria-hidden="true" />;
}

export function ProductCardSkeleton() {
  return (
    <article className="product-card product-card--skeleton" aria-label="Loading product">
      <Skeleton className="product-card-skeleton__image" />
      <div className="product-card__body">
        <Skeleton className="product-card-skeleton__line product-card-skeleton__line--short" />
        <Skeleton className="product-card-skeleton__line" />
        <Skeleton className="product-card-skeleton__line product-card-skeleton__line--mid" />
      </div>
    </article>
  );
}

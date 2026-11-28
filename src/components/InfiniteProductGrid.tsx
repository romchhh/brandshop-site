"use client";

import type { Product } from "@/lib/catalog";
import { PRODUCTS_PAGE_SIZE } from "@/lib/media";
import { useLoadMoreProducts } from "@/hooks/useLoadMoreProducts";
import { ProductCard } from "./ProductCard";

const GRID_CLASS =
  "grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5";

export function InfiniteProductGrid({
  products,
  forceNew = false,
  pageSize = PRODUCTS_PAGE_SIZE,
  priorityCount = 4,
  className,
}: {
  products: Product[];
  forceNew?: boolean;
  pageSize?: number;
  /** LCP: first N cards in the initial chunk only. */
  priorityCount?: number;
  className?: string;
}) {
  const { shown, hasMore, loadMoreRef } = useLoadMoreProducts(
    products,
    pageSize,
  );

  if (!products.length) return null;

  return (
    <>
      <div className={className ?? GRID_CLASS}>
        {shown.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            forceNew={forceNew}
            priority={i < priorityCount}
          />
        ))}
      </div>
      {hasMore ? (
        <div
          ref={loadMoreRef}
          className="flex h-14 items-center justify-center"
          aria-hidden
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sale/50" />
        </div>
      ) : null}
    </>
  );
}
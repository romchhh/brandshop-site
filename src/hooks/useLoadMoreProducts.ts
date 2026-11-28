"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LOAD_MORE_ROOT_MARGIN, PRODUCTS_PAGE_SIZE } from "@/lib/media";

function listFingerprint(items: readonly { id: number }[]): string {
  if (!items.length) return "0";
  const last = items[items.length - 1]!;
  return `${items.length}:${items[0]!.id}:${last.id}`;
}

export function useLoadMoreProducts<T extends { id: number }>(
  items: readonly T[],
  pageSize = PRODUCTS_PAGE_SIZE,
) {
  const [page, setPage] = useState(1);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const fingerprint = useMemo(() => listFingerprint(items), [items]);

  useEffect(() => {
    setPage(1);
  }, [fingerprint]);

  const shown = useMemo(
    () => items.slice(0, page * pageSize),
    [items, page, pageSize],
  );
  const hasMore = shown.length < items.length;

  useEffect(() => {
    const node = loadMoreRef.current;
    if (!node || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPage((p) => p + 1);
        }
      },
      { root: null, rootMargin: LOAD_MORE_ROOT_MARGIN, threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, shown.length]);

  return { shown, hasMore, loadMoreRef, page, setPage };
}
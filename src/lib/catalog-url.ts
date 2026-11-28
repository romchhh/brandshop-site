import type { CatalogFilters } from "@/lib/catalog";
import { isValidCatalogSize, normalizeSize } from "@/lib/feed/sizes";

/** Share-friendly aliases → canonical catalog size. */
const SIZE_SHARE_ALIASES: Record<string, string> = {
  XXL: "2XL",
  XXXL: "3XL",
  "2X": "2XL",
  "3X": "3XL",
};

export function parseSizesParam(raw: string | null): string[] {
  if (!raw?.trim()) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const part of raw.split(",")) {
    let size = normalizeSize(part);
    size = SIZE_SHARE_ALIASES[size] ?? size;
    if (!isValidCatalogSize(size) || seen.has(size)) continue;
    seen.add(size);
    out.push(size);
  }
  return out;
}

type CatalogQueryPatch = {
  categories?: number[];
  sizes?: string[];
  sale?: boolean;
  sort?: CatalogFilters["sort"] | null;
  q?: string | null;
};

/** Merge filter fields into current catalog query string. */
export function buildCatalogQuery(
  current: URLSearchParams | string,
  patch: CatalogQueryPatch,
): string {
  const params = new URLSearchParams(
    typeof current === "string" ? current : current.toString(),
  );

  if (patch.categories !== undefined) {
    if (patch.categories.length) params.set("cats", patch.categories.join(","));
    else params.delete("cats");
  }

  if (patch.sizes !== undefined) {
    params.delete("size");
    if (patch.sizes.length) params.set("sizes", patch.sizes.join(","));
    else params.delete("sizes");
  }

  if (patch.sale !== undefined) {
    if (patch.sale) params.set("sale", "1");
    else params.delete("sale");
  }

  if (patch.sort !== undefined) {
    if (patch.sort) params.set("sort", patch.sort);
    else params.delete("sort");
  }

  if (patch.q !== undefined) {
    if (patch.q?.trim()) params.set("q", patch.q.trim());
    else params.delete("q");
  }

  return params.toString();
}

/** Build shareable catalog URL from filter snapshot (keeps sort/q from current). */
export function catalogQueryFromFilters(
  current: URLSearchParams | string,
  filters: {
    categories: number[];
    sizes: string[];
    sale: boolean;
  },
): string {
  return buildCatalogQuery(current, {
    categories: filters.categories,
    sizes: filters.sizes,
    sale: filters.sale,
  });
}

export function catalogHref(qs: string): string {
  return qs ? `/catalog?${qs}` : "/catalog";
}

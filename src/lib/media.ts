/** How many product cards load per infinite-scroll step (catalog, home, promos). */
export const PRODUCTS_PAGE_SIZE = 10;

/** Intersection observer: load next chunk when sentinel is ~this far inside the viewport. */
export const LOAD_MORE_ROOT_MARGIN = "48px 0px";

/** Next/Image — grid cards (mobile-first, capped width on desktop). */
export const PRODUCT_GRID_IMAGE_QUALITY = 72;
export const PRODUCT_GRID_IMAGE_SIZES =
  "(max-width: 640px) 50vw, (max-width: 1024px) 30vw, 20vw";

/** Hero / product detail — slightly higher quality. */
export const PRODUCT_DETAIL_IMAGE_QUALITY = 78;
export const PRODUCT_HERO_IMAGE_SIZES = "(max-width: 767px) 70vw, 32vw";
"use client";

import Image from "next/image";
import { useState } from "react";
import { productImageUrl, type Product } from "@/lib/catalog";
import {
  PRODUCT_DETAIL_IMAGE_QUALITY,
  PRODUCT_GRID_IMAGE_SIZES,
} from "@/lib/media";

export function ProductImage({
  product,
  className = "",
  priority = false,
  sizes = PRODUCT_GRID_IMAGE_SIZES,
}: {
  product: Pick<Product, "title" | "article" | "photoSuffix" | "imageUrl">;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative aspect-[3/4] overflow-hidden rounded-2xl bg-ph ${className}`.trim()}
    >
      {!failed ? (
        <Image
          src={productImageUrl(product)}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          sizes={sizes}
          quality={PRODUCT_DETAIL_IMAGE_QUALITY}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-ph" aria-hidden />
      )}
    </div>
  );
}
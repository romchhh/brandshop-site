"use client";

import { useMemo } from "react";
import {
  interleaveByGroupRounds,
  promotionalProducts,
} from "@/lib/catalog";
import { useCatalog } from "./CatalogProvider";
import { CategoryRail } from "./CategoryRail";
import { HomeContacts } from "./HomeContacts";
import { HomeHero } from "./HomeHero";
import { HomePillLink } from "./HomePillLink";
import { InfiniteProductGrid } from "./InfiniteProductGrid";
import { Container, SectionTitle, TextLink } from "./ui";

function ProductSection({
  title,
  products,
  moreHref,
  moreLabel = "Показати ще",
  markNew = false,
  priorityCount = 0,
}: {
  title: string;
  products: ReturnType<typeof interleaveByGroupRounds>;
  moreHref?: string;
  moreLabel?: string;
  markNew?: boolean;
  priorityCount?: number;
}) {
  if (!products.length) return null;
  return (
    <section className="mt-14 border-t border-line pt-12 md:mt-16 md:pt-14">
      <SectionTitle>{title}</SectionTitle>
      <div className="mt-6">
        <InfiniteProductGrid
          products={products}
          forceNew={markNew}
          priorityCount={priorityCount}
        />
      </div>
      {moreHref ? (
        <div className="mt-6 flex justify-center">
          <HomePillLink href={moreHref}>{moreLabel}</HomePillLink>
        </div>
      ) : null}
    </section>
  );
}

export function HomePage() {
  const { products, productsById, categoryRank } = useCatalog();

  const newList = useMemo(
    () => interleaveByGroupRounds(products, categoryRank, 4),
    [products, categoryRank],
  );
  const saleList = useMemo(
    () => promotionalProducts(products, categoryRank),
    [products, categoryRank],
  );
  const allList = useMemo(
    () => interleaveByGroupRounds(products, categoryRank, 4),
    [products, categoryRank],
  );

  return (
    <>
      <HomeHero />

      <Container className="py-12 md:py-16">
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <SectionTitle>Категорії</SectionTitle>
            <TextLink href="/categories">Усі категорії</TextLink>
          </div>
          <CategoryRail productsById={productsById} products={products} />
        </section>

        <ProductSection
          title="Новинки"
          products={newList}
          moreHref="/catalog?sort=new"
          markNew
          priorityCount={4}
        />

        <ProductSection
          title="Акційні пропозиції"
          products={saleList}
          moreHref="/promotional-offers"
        />

        <ProductSection
          title="Всі товари"
          products={allList}
          moreHref="/catalog"
          moreLabel="До каталогу"
        />
      </Container>

      <HomeContacts />
    </>
  );
}
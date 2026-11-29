"use client";

import {
  homeAllItems,
  homeNewItems,
  homeSaleItems,
  type Product,
} from "@/lib/catalog";
import { useCatalog } from "./CatalogProvider";
import { CategoryRail } from "./CategoryRail";
import { HomeContacts } from "./HomeContacts";
import { HomeHero } from "./HomeHero";
import { HomePillLink } from "./HomePillLink";
import { ProductCard } from "./ProductCard";
import { Container, SectionTitle, TextLink } from "./ui";

function ProductSection({
  title,
  items,
  moreHref,
  moreLabel = "Показати ще",
  markNew = false,
}: {
  title: string;
  items: Product[];
  moreHref?: string;
  moreLabel?: string;
  markNew?: boolean;
}) {
  if (!items.length) return null;
  return (
    <section className="mt-14 border-t border-line pt-12 md:mt-16 md:pt-14">
      <SectionTitle>{title}</SectionTitle>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {items.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            forceNew={markNew}
            priority={i < 4}
          />
        ))}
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

  const newItems = homeNewItems(products, categoryRank);
  const saleItems = homeSaleItems(products, categoryRank);
  const allItems = homeAllItems(products, 4, categoryRank);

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
          items={newItems}
          moreHref="/catalog?sort=new"
          markNew
        />

        <ProductSection
          title="Акційні пропозиції"
          items={saleItems}
          moreHref="/promotional-offers"
        />

        <ProductSection
          title="Всі товари"
          items={allItems}
          moreHref="/catalog"
          moreLabel="До каталогу"
        />
      </Container>

      <HomeContacts />
    </>
  );
}

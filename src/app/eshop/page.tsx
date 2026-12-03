import React from "react";
import type { Metadata } from "next";
import { StoreShell } from "@/components/StoreShell";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { getCategories, getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Naše čokolády — E-shop",
  description:
    "Kompletná ponuka ručne vyrábaných horkých, mliečnych a bielych čokolád Čokoláda Koller.",
};

export default async function EshopPage({
  searchParams,
}: {
  searchParams: Promise<{ kategoria?: string }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <StoreShell>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow eyebrow-light">Kompletný katalóg</div>
          <h1 className="page-hero-title">Naše čokolády</h1>
          <p className="page-hero-sub">
            Každú tabuľku vyrábame ručne v malých sériách v Malinove. Vyberte si z našej ponuky
            horkej, mliečnej a bielej čokolády s prírodným ovocím a výberovými orechmi.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <CatalogBrowser
            initialProducts={products}
            categories={categories}
            initialCategory={params.kategoria || "all"}
          />
        </div>
      </section>
    </StoreShell>
  );
}

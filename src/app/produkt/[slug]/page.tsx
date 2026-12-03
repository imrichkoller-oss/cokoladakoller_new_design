import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { StoreShell } from "@/components/StoreShell";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";
import { getProductBySlug, getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produkt nenájdený" };
  return {
    title: product.name,
    description: product.short_description || product.description || undefined,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const relatedAll = await getProducts({ categorySlug: product.category_slug });
  const related = relatedAll.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <StoreShell>
      <section className="section section-tight">
        <div className="container">
          <ProductDetailClient product={product} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-cream section-tight">
          <div className="container">
            <div className="section-header" style={{ marginBottom: 36 }}>
              <div>
                <div className="eyebrow">Mohlo by vám zachutiť</div>
                <h2 className="section-title" style={{ fontSize: "2.2rem" }}>
                  Súvisiace čokolády
                </h2>
              </div>
            </div>
            <div className="products-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </StoreShell>
  );
}

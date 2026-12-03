"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Plus, Gift } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    if (!product.in_stock) return;
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        sku: product.sku,
        name: product.name,
        price: product.price,
        weight_grams: product.weight_grams,
        image_url: product.image_url || "/images/editorial/hero-atelier.jpg",
        category_name: product.category_name || "Čokoláda",
      },
      1
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="product-card">
      <Link href={`/produkt/${product.slug}`} className="product-media">
        <div className="product-badges">
          {product.is_gift_box && (
            <span className="badge badge-gold">
              <Gift size={11} /> Darčeková krabička
            </span>
          )}
          {!product.in_stock && <span className="badge badge-out">Vypredané</span>}
          {product.in_stock && product.cocoa_percentage && !product.is_gift_box && (
            <span className="badge badge-dark">{product.cocoa_percentage}</span>
          )}
        </div>
        <img
          src={product.image_url || "/images/editorial/hero-atelier.jpg"}
          alt={product.name}
          loading="lazy"
        />
      </Link>

      <div className="product-body">
        <div className="product-meta-row">
          <span>{product.category_name || "Čokoláda"}</span>
          <span>{product.weight_grams} g</span>
        </div>

        <Link href={`/produkt/${product.slug}`} className="product-title">
          {product.name}
        </Link>

        <p className="product-excerpt">
          {product.short_description || product.description || "Ručne vyrábaná čokoláda z Malinova."}
        </p>

        <div className="product-footer">
          <div>
            <span className="product-price">{formatPrice(product.price)}</span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="product-price-old">
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>

          <button
            type="button"
            className={`add-mini-btn ${justAdded ? "added" : ""}`}
            onClick={handleAdd}
            disabled={!product.in_stock}
          >
            {justAdded ? (
              <>
                <Check size={14} /> Pridané
              </>
            ) : (
              <>
                <Plus size={14} /> Košík
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

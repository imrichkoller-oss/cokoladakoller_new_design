"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Minus, Plus, ShoppingBag, ThermometerSun, ShieldCheck, Gift } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const gallery = product.gallery.length
    ? product.gallery
    : [product.image_url || "/images/editorial/hero-atelier.jpg"];
  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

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
        image_url: gallery[0],
        category_name: product.category_name || "Čokoláda",
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div>
      <nav className="breadcrumb" aria-label="Navigačná cesta">
        <Link href="/">Domov</Link>
        <span>/</span>
        <Link href="/eshop">Naše čokolády</Link>
        {product.category_slug && (
          <>
            <span>/</span>
            <Link href={`/eshop?kategoria=${product.category_slug}`}>
              {product.category_name}
            </Link>
          </>
        )}
        <span>/</span>
        <span style={{ color: "var(--ink-900)" }}>{product.name}</span>
      </nav>

      <div className="product-detail-grid">
        <div>
          <div className="gallery-main">
            <img src={activeImage} alt={product.name} />
          </div>
          {gallery.length > 1 && (
            <div className="gallery-thumbs">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`gallery-thumb ${activeImage === imgUrl ? "active" : ""}`}
                  onClick={() => setActiveImage(imgUrl)}
                >
                  <img src={imgUrl} alt={`${product.name} — náhľad ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="eyebrow">
            {product.category_name || "Čokoláda"}
            {product.sku ? ` · Kód ${product.sku}` : ""}
          </div>

          <h1
            className="font-serif"
            style={{ fontSize: "clamp(2rem, 3.4vw, 2.9rem)", lineHeight: 1.12 }}
          >
            {product.name}
          </h1>

          {product.is_gift_box && (
            <div style={{ marginTop: 12 }}>
              <span className="badge badge-gold">
                <Gift size={12} /> Balené v darčekovej krabičke
              </span>
            </div>
          )}

          <div className="detail-price">
            {formatPrice(product.price)}
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="product-price-old" style={{ fontSize: "1.2rem" }}>
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>
          <div className="detail-vat">
            Cena vrátane DPH 23 % ·{" "}
            <strong style={{ color: product.in_stock ? "var(--success)" : "var(--danger)" }}>
              {product.in_stock ? "Skladom — expedujeme do 2–5 dní" : "Momentálne vypredané"}
            </strong>
          </div>

          <p style={{ fontSize: "1.02rem", lineHeight: 1.82, color: "var(--ink-700)", margin: 0 }}>
            {product.description || product.short_description}
          </p>

          <div className="detail-specs">
            <div>
              <div className="spec-label">Hmotnosť</div>
              <div className="spec-val">{product.weight_grams} g</div>
            </div>
            <div>
              <div className="spec-label">Základ</div>
              <div className="spec-val">{product.cocoa_percentage || "Výberové kakao"}</div>
            </div>
            <div>
              <div className="spec-label">Výroba</div>
              <div className="spec-val">Ručná · Malinovo</div>
            </div>
          </div>

          <div className="qty-purchase-row">
            <div className="qty-stepper">
              <button
                type="button"
                aria-label="Znížiť množstvo"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                <Minus size={16} />
              </button>
              <span>{qty}</span>
              <button
                type="button"
                aria-label="Zvýšiť množstvo"
                onClick={() => setQty((q) => q + 1)}
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              id="detail-add-to-cart"
              className="btn btn-gold"
              style={{ flex: 1 }}
              disabled={!product.in_stock}
              onClick={handleAdd}
            >
              {added ? (
                <>
                  <Check size={17} /> Pridané do košíka
                </>
              ) : (
                <>
                  <ShoppingBag size={17} /> Pridať do košíka — {formatPrice(product.price * qty)}
                </>
              )}
            </button>
          </div>

          {product.ingredients && (
            <div className="ingredients-box">
              <h4>Zloženie</h4>
              <p>{product.ingredients}</p>
            </div>
          )}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              marginTop: 22,
              fontSize: "0.82rem",
              color: "var(--ink-500)",
            }}
          >
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <ThermometerSun size={18} color="var(--gold-600)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Skladujte v suchu, pri teplote do 20 °C a mimo priameho slnečného žiarenia.</span>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <ShieldCheck size={18} color="var(--gold-600)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Ručne balené a kontrolované priamo v rodinnej čokoládovni v Malinove.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

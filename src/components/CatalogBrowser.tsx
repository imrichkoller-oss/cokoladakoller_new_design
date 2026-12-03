"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface CatalogBrowserProps {
  initialProducts: Product[];
  categories: Category[];
  initialCategory?: string;
}

export function CatalogBrowser({
  initialProducts,
  categories,
  initialCategory = "all",
}: CatalogBrowserProps) {
  const [selectedCat, setSelectedCat] = useState<string>(initialCategory || "all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = [...initialProducts];
    if (selectedCat !== "all") {
      list = list.filter((p) => p.category_slug === selectedCat);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q) ||
          (p.ingredients || "").toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }
    if (sort === "price_asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === "price_desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === "name_asc") {
      list.sort((a, b) => a.name.localeCompare(b.name, "sk"));
    }
    return list;
  }, [initialProducts, selectedCat, search, sort]);

  return (
    <div>
      <div className="catalog-toolbar">
        <div className="filter-tabs" role="tablist" aria-label="Kategórie čokolád">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCat === "all"}
            className={`filter-tab ${selectedCat === "all" ? "active" : ""}`}
            onClick={() => setSelectedCat("all")}
          >
            Všetky ({initialProducts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCat === cat.slug}
              className={`filter-tab ${selectedCat === cat.slug ? "active" : ""}`}
              onClick={() => setSelectedCat(cat.slug)}
            >
              {cat.name} ({cat.product_count ?? 0})
            </button>
          ))}
        </div>

        <div className="catalog-controls">
          <div className="search-box">
            <Search size={16} />
            <input
              type="search"
              className="input"
              placeholder="Hľadať príchuť, ovocie..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="select"
            style={{ width: 200 }}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Zoradiť produkty"
          >
            <option value="featured">Odporúčané</option>
            <option value="price_asc">Od najlacnejších</option>
            <option value="price_desc">Od najdrahších</option>
            <option value="name_asc">Podľa názvu (A–Z)</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel-card" style={{ textAlign: "center", padding: "64px 24px" }}>
          <h3 className="font-serif" style={{ fontSize: "1.8rem", marginBottom: 10 }}>
            Žiadne čokolády nezodpovedajú vášmu výberu
          </h3>
          <p style={{ color: "var(--ink-500)", marginBottom: 22 }}>
            Skúste zmeniť vyhľadávaný výraz alebo prepnite kategóriu na všetky produkty.
          </p>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => {
              setSelectedCat("all");
              setSearch("");
            }}
          >
            Zobraziť celú ponuku
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

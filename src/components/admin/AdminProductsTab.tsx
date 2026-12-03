"use client";

import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Upload, X, Search, Star, Check } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";

interface ProductFormState {
  id?: number;
  name: string;
  sku: string;
  category_id: number;
  price: string;
  compare_at_price: string;
  weight_grams: string;
  cocoa_percentage: string;
  stock_qty: string;
  image_url: string;
  short_description: string;
  description: string;
  ingredients: string;
  in_stock: boolean;
  is_featured: boolean;
  is_gift_box: boolean;
  is_active: boolean;
}

const EMPTY_FORM: ProductFormState = {
  name: "",
  sku: "",
  category_id: 1,
  price: "3.90",
  compare_at_price: "",
  weight_grams: "100",
  cocoa_percentage: "min. 70 % kakaa",
  stock_qty: "50",
  image_url: "/images/editorial/hero-atelier.jpg",
  short_description: "",
  description: "",
  ingredients: "",
  in_stock: true,
  is_featured: false,
  is_gift_box: false,
  is_active: true,
};

export function AdminProductsTab() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ProductFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      setProducts(data.products || []);
      setCategories(data.categories || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    setForm({
      ...EMPTY_FORM,
      category_id: categories[0]?.id || 1,
    });
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setForm({
      id: p.id,
      name: p.name,
      sku: p.sku,
      category_id: p.category_id,
      price: String(p.price),
      compare_at_price: p.compare_at_price != null ? String(p.compare_at_price) : "",
      weight_grams: String(p.weight_grams),
      cocoa_percentage: p.cocoa_percentage || "",
      stock_qty: String(p.stock_qty),
      image_url: p.image_url || "",
      short_description: p.short_description || "",
      description: p.description || "",
      ingredients: p.ingredients || "",
      in_stock: p.in_stock,
      is_featured: p.is_featured,
      is_gift_box: p.is_gift_box,
      is_active: p.is_active,
    });
    setModalOpen(true);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((prev) => ({ ...prev, image_url: data.url }));
      } else {
        alert(data.error || "Obrázok sa nepodarilo nahrať.");
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price.replace(",", ".")),
        compare_at_price: form.compare_at_price
          ? Number(form.compare_at_price.replace(",", "."))
          : null,
        weight_grams: Number(form.weight_grams || 100),
        stock_qty: Number(form.stock_qty || 0),
      };
      const url = form.id ? `/api/admin/products/${form.id}` : "/api/admin/products";
      const method = form.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        alert(err.error || "Nepodarilo sa uložiť produkt.");
        return;
      }
      setModalOpen(false);
      setFeedback(form.id ? "Produkt bol upravený." : "Nový produkt bol pridaný.");
      setTimeout(() => setFeedback(""), 3000);
      await loadData();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Naozaj chcete odstrániť produkt „${p.name}“?`)) return;
    const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Produkt bol odstránený.");
      setTimeout(() => setFeedback(""), 3000);
      await loadData();
    }
  };

  const quickToggle = async (p: Product, field: "is_active" | "in_stock" | "is_featured") => {
    await fetch(`/api/admin/products/${p.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !p[field] }),
    });
    await loadData();
  };

  const filtered = products.filter((p) => {
    if (catFilter !== "all" && p.category_slug !== catFilter) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <div>
          <h1 className="font-serif" style={{ fontSize: "2.2rem" }}>Správa produktov</h1>
          <p style={{ margin: "4px 0 0", color: "var(--ink-500)", fontSize: "0.9rem" }}>
            Pridávajte, upravujte alebo odoberajte čokolády v katalógu ({products.length} položiek v MariaDB).
          </p>
        </div>
        <button type="button" id="admin-add-product-btn" className="btn btn-gold" onClick={openCreate}>
          <Plus size={16} /> Pridať produkt
        </button>
      </div>

      {feedback && (
        <div className="alert alert-success" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Check size={16} /> {feedback}
        </div>
      )}

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
        <div className="search-box" style={{ width: 280 }}>
          <Search size={16} />
          <input
            className="input"
            placeholder="Hľadať názov alebo SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="select"
          style={{ width: 220 }}
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          <option value="all">Všetky kategórie</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Produkt</th>
              <th>Kategória</th>
              <th>Cena</th>
              <th>Sklad</th>
              <th>Výber</th>
              <th>Stav</th>
              <th style={{ textAlign: "right" }}>Akcie</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: 36 }}>
                  Načítavam produkty...
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <img
                        src={p.image_url || "/images/editorial/hero-atelier.jpg"}
                        alt={p.name}
                        style={{ width: 46, height: 46, objectFit: "cover", border: "1px solid var(--line-light)" }}
                      />
                      <div>
                        <div style={{ fontWeight: 600 }}>{p.name}</div>
                        <div style={{ fontSize: "0.76rem", color: "var(--ink-500)" }}>
                          SKU: {p.sku || "—"} · {p.weight_grams} g
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>{p.category_name}</td>
                  <td>
                    <strong>{formatPrice(p.price)}</strong>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => quickToggle(p, "in_stock")}
                      className={`status-pill ${p.in_stock ? "status-success" : "status-danger"}`}
                      style={{ border: "none", cursor: "pointer" }}
                    >
                      {p.in_stock ? `Skladom (${p.stock_qty})` : "Vypredané"}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => quickToggle(p, "is_featured")}
                      title="Zobraziť na úvodnej stránke"
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: p.is_featured ? "var(--gold-500)" : "var(--ink-400)",
                      }}
                    >
                      <Star size={18} fill={p.is_featured ? "var(--gold-400)" : "none"} />
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => quickToggle(p, "is_active")}
                      className={`status-pill ${p.is_active ? "status-gold" : "status-muted"}`}
                      style={{ border: "none", cursor: "pointer" }}
                    >
                      {p.is_active ? "Aktívny" : "Skrytý"}
                    </button>
                  </td>
                  <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      style={{ marginRight: 6 }}
                      onClick={() => openEdit(p)}
                    >
                      <Pencil size={13} /> Upraviť
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      style={{ color: "var(--danger)", borderColor: "rgba(158,42,43,0.3)" }}
                      onClick={() => handleDelete(p)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="font-serif" style={{ fontSize: "1.55rem", color: "var(--ivory-50)" }}>
                {form.id ? "Upraviť produkt" : "Nová čokoláda"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{ background: "none", border: "none", color: "var(--ivory-50)", cursor: "pointer" }}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSave} className="modal-body">
              <div className="form-grid">
                <div className="form-field full">
                  <label className="form-label">Názov produktu *</label>
                  <input
                    required
                    className="input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Kategória *</label>
                  <select
                    className="select"
                    value={form.category_id}
                    onChange={(e) => setForm({ ...form, category_id: Number(e.target.value) })}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label">Katalógové číslo (SKU)</label>
                  <input
                    className="input"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Cena s DPH (€) *</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    min="0"
                    className="input"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Pôvodná cena (€ — voliteľná)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="input"
                    value={form.compare_at_price}
                    onChange={(e) => setForm({ ...form, compare_at_price: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Hmotnosť (g)</label>
                  <input
                    type="number"
                    className="input"
                    value={form.weight_grams}
                    onChange={(e) => setForm({ ...form, weight_grams: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Podiel kakaa / základ</label>
                  <input
                    className="input"
                    value={form.cocoa_percentage}
                    onChange={(e) => setForm({ ...form, cocoa_percentage: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Počet kusov na sklade</label>
                  <input
                    type="number"
                    min="0"
                    className="input"
                    value={form.stock_qty}
                    onChange={(e) => setForm({ ...form, stock_qty: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Nahrať fotografiu</label>
                  <label
                    className="btn btn-outline-dark btn-sm"
                    style={{ cursor: "pointer", height: 42 }}
                  >
                    <Upload size={14} /> {uploading ? "Nahrávam..." : "Vybrať obrázok"}
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={handleUpload}
                    />
                  </label>
                </div>
                <div className="form-field full">
                  <label className="form-label">URL obrázka produktu</label>
                  <input
                    className="input"
                    value={form.image_url}
                    onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">Krátky popis</label>
                  <input
                    className="input"
                    value={form.short_description}
                    onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">Detailný popis</label>
                  <textarea
                    rows={4}
                    className="textarea"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">Zloženie</label>
                  <textarea
                    rows={2}
                    className="textarea"
                    value={form.ingredients}
                    onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
                  />
                </div>
                <div className="form-field full" style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: 20 }}>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <input
                      type="checkbox"
                      checked={form.in_stock}
                      onChange={(e) => setForm({ ...form, in_stock: e.target.checked })}
                    />
                    Skladom
                  </label>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <input
                      type="checkbox"
                      checked={form.is_active}
                      onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                    />
                    Viditeľný v e-shope
                  </label>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <input
                      type="checkbox"
                      checked={form.is_featured}
                      onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                    />
                    Zobraziť v „Vyberáme“
                  </label>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <input
                      type="checkbox"
                      checked={form.is_gift_box}
                      onChange={(e) => setForm({ ...form, is_gift_box: e.target.checked })}
                    />
                    Darčeková krabička
                  </label>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 26 }}>
                <button type="button" className="btn btn-outline-dark" onClick={() => setModalOpen(false)}>
                  Zrušiť
                </button>
                <button type="submit" className="btn btn-gold" disabled={saving}>
                  {saving ? "Ukladám..." : "Uložiť produkt"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { getCurrentAdmin } from "@/lib/auth";
import { getCategories, getProductById, getProducts } from "@/lib/catalog";
import { ensureDatabaseReady, getPool } from "@/lib/db";
import { slugifySk } from "@/lib/format";

export async function GET(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || undefined;
  const category = searchParams.get("category") || undefined;

  const [products, categories] = await Promise.all([
    getProducts({ includeInactive: true, search, categorySlug: category }),
    getCategories(true),
  ]);
  return NextResponse.json({ products, categories });
}

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const name = String(body.name || "").trim();
    const price = Number(body.price);
    const categoryId = Number(body.category_id);

    if (!name || Number.isNaN(price) || price < 0 || !categoryId) {
      return NextResponse.json(
        { error: "Vyplňte prosím názov produktu, platnú cenu a kategóriu." },
        { status: 400 }
      );
    }

    const baseSlug = slugifySk(body.slug || name) || `cokolada-${Date.now()}`;
    const pool = getPool();

    // Ensure unique slug
    let slug = baseSlug;
    let suffix = 1;
    while (true) {
      const [existing] = await pool.query<Array<{ id: number }> & import("mysql2/promise").RowDataPacket[]>(
        `SELECT id FROM products WHERE slug = ? LIMIT 1`,
        [slug]
      );
      if (!existing.length) break;
      slug = `${baseSlug}-${suffix++}`;
    }

    const imageUrl = String(body.image_url || "").trim() || "/images/editorial/hero-atelier.jpg";
    const gallery = Array.isArray(body.gallery) && body.gallery.length ? body.gallery : [imageUrl];

    const [res] = await pool.execute<ResultSetHeader>(
      `INSERT INTO products (
        sku, slug, name, short_description, description, ingredients,
        cocoa_percentage, weight_grams, price, compare_at_price, category_id,
        image_url, gallery_json, stock_qty, in_stock, is_featured, is_gift_box, is_active, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(body.sku || "").trim(),
        slug,
        name,
        String(body.short_description || "").trim() || null,
        String(body.description || "").trim() || null,
        String(body.ingredients || "").trim() || null,
        String(body.cocoa_percentage || "").trim() || null,
        Number(body.weight_grams || 100),
        price,
        body.compare_at_price != null && body.compare_at_price !== ""
          ? Number(body.compare_at_price)
          : null,
        categoryId,
        imageUrl,
        JSON.stringify(gallery),
        Number(body.stock_qty ?? 50),
        body.in_stock === false ? 0 : 1,
        body.is_featured ? 1 : 0,
        body.is_gift_box ? 1 : 0,
        body.is_active === false ? 0 : 1,
        Number(body.sort_order ?? 100),
      ]
    );

    const product = await getProductById(res.insertId);
    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/products error:", err);
    return NextResponse.json(
      { error: "Produkt sa nepodarilo vytvoriť." },
      { status: 500 }
    );
  }
}

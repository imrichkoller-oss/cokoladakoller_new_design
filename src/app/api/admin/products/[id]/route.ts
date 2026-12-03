import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getProductById } from "@/lib/catalog";
import { ensureDatabaseReady, getPool } from "@/lib/db";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const { id } = await context.params;
    const productId = Number(id);
    const existing = await getProductById(productId);
    if (!existing) {
      return NextResponse.json({ error: "Produkt nebol nájdený." }, { status: 404 });
    }

    const body = await request.json();
    const pool = getPool();
    const imageUrl =
      body.image_url !== undefined
        ? String(body.image_url || "").trim() || existing.image_url
        : existing.image_url;
    const gallery = Array.isArray(body.gallery)
      ? body.gallery
      : imageUrl
      ? [imageUrl, ...existing.gallery.filter((g) => g !== imageUrl)]
      : existing.gallery;

    await pool.execute(
      `UPDATE products SET
        sku = ?,
        name = ?,
        short_description = ?,
        description = ?,
        ingredients = ?,
        cocoa_percentage = ?,
        weight_grams = ?,
        price = ?,
        compare_at_price = ?,
        category_id = ?,
        image_url = ?,
        gallery_json = ?,
        stock_qty = ?,
        in_stock = ?,
        is_featured = ?,
        is_gift_box = ?,
        is_active = ?
      WHERE id = ?`,
      [
        body.sku !== undefined ? String(body.sku).trim() : existing.sku,
        body.name !== undefined ? String(body.name).trim() : existing.name,
        body.short_description !== undefined
          ? String(body.short_description || "").trim() || null
          : existing.short_description,
        body.description !== undefined
          ? String(body.description || "").trim() || null
          : existing.description,
        body.ingredients !== undefined
          ? String(body.ingredients || "").trim() || null
          : existing.ingredients,
        body.cocoa_percentage !== undefined
          ? String(body.cocoa_percentage || "").trim() || null
          : existing.cocoa_percentage,
        body.weight_grams !== undefined ? Number(body.weight_grams) : existing.weight_grams,
        body.price !== undefined ? Number(body.price) : existing.price,
        body.compare_at_price !== undefined
          ? body.compare_at_price === "" || body.compare_at_price === null
            ? null
            : Number(body.compare_at_price)
          : existing.compare_at_price,
        body.category_id !== undefined ? Number(body.category_id) : existing.category_id,
        imageUrl,
        JSON.stringify(gallery),
        body.stock_qty !== undefined ? Number(body.stock_qty) : existing.stock_qty,
        body.in_stock !== undefined ? (body.in_stock ? 1 : 0) : existing.in_stock ? 1 : 0,
        body.is_featured !== undefined
          ? body.is_featured
            ? 1
            : 0
          : existing.is_featured
          ? 1
          : 0,
        body.is_gift_box !== undefined
          ? body.is_gift_box
            ? 1
            : 0
          : existing.is_gift_box
          ? 1
          : 0,
        body.is_active !== undefined ? (body.is_active ? 1 : 0) : existing.is_active ? 1 : 0,
        productId,
      ]
    );

    const updated = await getProductById(productId);
    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error("PUT /api/admin/products/[id] error:", err);
    return NextResponse.json(
      { error: "Produkt sa nepodarilo upraviť." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const { id } = await context.params;
    const pool = getPool();
    await pool.execute(`DELETE FROM products WHERE id = ?`, [Number(id)]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/admin/products/[id] error:", err);
    return NextResponse.json(
      { error: "Produkt sa nepodarilo odstrániť." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getShippingMethods } from "@/lib/catalog";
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
    const body = await request.json();
    const pool = getPool();
    await pool.execute(
      `UPDATE shipping_methods SET
        name = ?, description = ?, price = ?, free_above = ?,
        estimated_days = ?, is_pickup = ?, is_active = ?
       WHERE id = ?`,
      [
        String(body.name || "").trim(),
        String(body.description || "").trim() || null,
        Number(body.price || 0),
        body.free_above !== "" && body.free_above != null ? Number(body.free_above) : null,
        String(body.estimated_days || "2–5 pracovných dní").trim(),
        body.is_pickup ? 1 : 0,
        body.is_active ? 1 : 0,
        Number(id),
      ]
    );
    const shippingMethods = await getShippingMethods(true);
    return NextResponse.json({ shippingMethods });
  } catch (err) {
    console.error("PUT /api/admin/shipping/[id] error:", err);
    return NextResponse.json(
      { error: "Doprava sa nepodarila aktualizovať." },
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
  await ensureDatabaseReady();
  const { id } = await context.params;
  const pool = getPool();
  await pool.execute(`DELETE FROM shipping_methods WHERE id = ?`, [Number(id)]);
  const shippingMethods = await getShippingMethods(true);
  return NextResponse.json({ shippingMethods });
}
